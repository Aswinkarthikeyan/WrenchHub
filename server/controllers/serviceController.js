import path from 'path'
import serviceModel from '../models/service.js'
import fs from 'fs/promises'

// ADD NEW SERVICE
export const addService = async (req, res) => {
    try {

        // Receive form fields from React
        const {
            servicetitle,
            serviceprice,
            servicedescription
        } = req.body

        console.log('BODY:', req.body)
        console.log('FILE:', req.file)

        // Validate all fields and image
        if (
            !servicetitle?.trim() ||
            !serviceprice?.trim() ||
            !servicedescription?.trim() ||
            !req.file
        ) {

            if (req.file?.path) {
                await fs.unlink(req.file.path).catch(() => {})
            }

            return res.status(400).json({
                msg: 'All fields and service image are required!'
            })
        }

        // Convert price into a number
        const servicePrice = Number(serviceprice)

        if (!Number.isFinite(servicePrice) || servicePrice < 0) {

            await fs.unlink(req.file.path).catch(() => {})

            return res.status(400).json({
                msg: 'Invalid service price!'
            })
        }

        // Create image URL
        const imageUrl = `/uploads/${req.file.filename}`

        // Save service in MongoDB
        const newService = await serviceModel.create({

            servicetitle: servicetitle.trim(),

            serviceprice: servicePrice,

            servicedescription: servicedescription.trim(),

            serviceimage: imageUrl

        })

        return res.status(201).json({
            msg: 'Service added successfully!',
            service: newService
        })

    } catch (error) {

        // Remove uploaded image if database save fails
        if (req.file?.path) {
            await fs.unlink(req.file.path).catch(() => {})
        }

        console.error('Add Service Error:', error)

        return res.status(500).json({
            msg: 'Unable to add service!',
            error: error.message
        })
    }
}


// GET ALL SERVICES
export const service = async (req, res) => {

    try {

        const getService = await serviceModel.find().sort({
            createdAt: -1
        })

        return res.status(200).json({
            msg: 'Services fetched successfully!',
            services: getService
        })

    } catch (error) {

        console.error('Get Services Error:', error)

        return res.status(500).json({
            msg: 'Unable to fetch services!',
            error: error.message
        })
    }
}





// DELETE OLD UPLOADED IMAGE
const removeImage = async (imageUrl) => {

    if (!imageUrl) return

    const filename = path.basename(imageUrl)

    const imagePath = path.join(
        process.cwd(),
        'uploads',
        filename
    )

    await fs.unlink(imagePath).catch(error => {
        if (error.code !== 'ENOENT') {
            console.error('Image deletion error:', error)
        }
    })
}


// UPDATE SERVICE
export const updateService = async (req, res) => {

    let newImagePath = req.file?.path

    try {

        const { id } = req.params

        const {
            servicetitle,
            servicedescription,
            serviceprice
        } = req.body

        const existingService = await serviceModel.findById(id)

        if (!existingService) {

            if (newImagePath) {
                await fs.unlink(newImagePath).catch(() => {})
            }

            return res.status(404).json({
                msg: 'Service not found!'
            })
        }

        // Validate updated fields
        if (
            !servicetitle?.trim() ||
            !servicedescription?.trim() ||
            serviceprice === undefined ||
            serviceprice.trim() === ''
        ) {

            if (newImagePath) {
                await fs.unlink(newImagePath).catch(() => {})
            }

            return res.status(400).json({
                msg: 'All service fields are required!'
            })
        }

        const price = Number(serviceprice)

        if (!Number.isFinite(price) || price < 0) {

            if (newImagePath) {
                await fs.unlink(newImagePath).catch(() => {})
            }

            return res.status(400).json({
                msg: 'Invalid service price!'
            })
        }

        const oldImage = existingService.serviceimage

        // Update text fields
        existingService.servicetitle = servicetitle.trim()
        existingService.servicedescription = servicedescription.trim()
        existingService.serviceprice = price

        // Replace image only if a new one was uploaded
        if (req.file) {
            existingService.serviceimage = `/uploads/${req.file.filename}`
        }

        const updatedService = await existingService.save()

        // Remove previous image after successful database save
        if (req.file) {
            await removeImage(oldImage)
        }

        newImagePath = null

        return res.status(200).json({
            msg: 'Service updated successfully!',
            service: updatedService
        })

    } catch (error) {

        if (newImagePath) {
            await fs.unlink(newImagePath).catch(() => {})
        }

        console.error('Update Service Error:', error)

        return res.status(500).json({
            msg: 'Unable to update service!',
            error: error.message
        })
    }
}


// DELETE SERVICE
export const deleteService = async (req, res) => {

    try {

        const { id } = req.params

        const deletedService = await serviceModel.findByIdAndDelete(id)

        if (!deletedService) {

            return res.status(404).json({
                msg: 'Service not found!'
            })
        }

        // Delete its uploaded image
        await removeImage(deletedService.serviceimage)

        return res.status(200).json({
            msg: 'Service deleted successfully!'
        })

    } catch (error) {

        console.error('Delete Service Error:', error)

        return res.status(500).json({
            msg: 'Unable to delete service!',
            error: error.message
        })
    }
}
