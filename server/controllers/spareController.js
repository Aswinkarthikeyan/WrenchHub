import path from 'path'
import spareModel from '../models/spare.js'
import fs from 'fs/promises'

// ADD NEW SPARE
export const addSpare = async (req, res) => {

    try {

        // Receive data from React
        const {
            sparetitle,
            sparedescription,
            spareprice
        } = req.body

        console.log('BODY:', req.body)
        console.log('FILE:', req.file)

        // Validate all fields
        if (
            !sparetitle?.trim() ||
            !sparedescription?.trim() ||
            !spareprice?.trim() ||
            !req.file
        ) {

            if (req.file?.path) {
                await fs.unlink(req.file.path).catch(() => {})
            }

            return res.status(400).json({
                msg: 'All fields and spare image are required!'
            })
        }

        // Convert price into number
        const sparePrice = Number(spareprice)

        if (!Number.isFinite(sparePrice) || sparePrice < 0) {

            await fs.unlink(req.file.path).catch(() => {})

            return res.status(400).json({
                msg: 'Invalid spare price!'
            })
        }

        // Image URL
        const imageUrl = `/uploads/${req.file.filename}`

        // Save in MongoDB
        const newSpare = await spareModel.create({

            sparetitle: sparetitle.trim(),

            sparedescription: sparedescription.trim(),

            spareprice: sparePrice,

            spareimage: imageUrl

        })

        return res.status(201).json({
            msg: 'Spare added successfully!',
            spare: newSpare
        })

    } catch (error) {

        if (req.file?.path) {
            await fs.unlink(req.file.path).catch(() => {})
        }

        console.error('Add Spare Error:', error)

        return res.status(500).json({
            msg: 'Unable to add spare!',
            error: error.message
        })
    }
}


// GET ALL SPARES
export const getSpares = async (req, res) => {

    try {

        const spares = await spareModel.find().sort({
            createdAt: -1
        })

        return res.status(200).json({
            msg: 'Spares fetched successfully!',
            spares
        })

    } catch (error) {

        console.error('Get Spares Error:', error)

        return res.status(500).json({
            msg: 'Unable to fetch spares!',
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


// UPDATE SPARE
export const updateSpare = async (req, res) => {

    let newImagePath = req.file?.path

    try {

        const { id } = req.params

        const {
            sparetitle,
            sparedescription,
            spareprice
        } = req.body

        const existingSpare = await spareModel.findById(id)

        if (!existingSpare) {

            if (newImagePath) {
                await fs.unlink(newImagePath).catch(() => {})
            }

            return res.status(404).json({
                msg: 'Spare part not found!'
            })
        }

        // Validate fields
        if (
            !sparetitle?.trim() ||
            !sparedescription?.trim() ||
            spareprice === undefined ||
            spareprice.trim() === ''
        ) {

            if (newImagePath) {
                await fs.unlink(newImagePath).catch(() => {})
            }

            return res.status(400).json({
                msg: 'All spare fields are required!'
            })
        }

        const price = Number(spareprice)

        if (!Number.isFinite(price) || price < 0) {

            if (newImagePath) {
                await fs.unlink(newImagePath).catch(() => {})
            }

            return res.status(400).json({
                msg: 'Invalid spare price!'
            })
        }

        const oldImage = existingSpare.spareimage

        // Update text fields
        existingSpare.sparetitle = sparetitle.trim()
        existingSpare.sparedescription = sparedescription.trim()
        existingSpare.spareprice = price

        // Replace image only if a new one is uploaded
        if (req.file) {
            existingSpare.spareimage = `/uploads/${req.file.filename}`
        }

        const updatedSpare = await existingSpare.save()

        // Delete old image after successful update
        if (req.file) {
            await removeImage(oldImage)
        }

        newImagePath = null

        return res.status(200).json({
            msg: 'Spare updated successfully!',
            spare: updatedSpare
        })

    } catch (error) {

        if (newImagePath) {
            await fs.unlink(newImagePath).catch(() => {})
        }

        console.error('Update Spare Error:', error)

        return res.status(500).json({
            msg: 'Unable to update spare!',
            error: error.message
        })
    }
}


// DELETE SPARE
export const deleteSpare = async (req, res) => {

    try {

        const { id } = req.params

        const deletedSpare = await spareModel.findByIdAndDelete(id)

        if (!deletedSpare) {

            return res.status(404).json({
                msg: 'Spare part not found!'
            })
        }

        // Delete its uploaded image
        await removeImage(deletedSpare.spareimage)

        return res.status(200).json({
            msg: 'Spare deleted successfully!'
        })

    } catch (error) {

        console.error('Delete Spare Error:', error)

        return res.status(500).json({
            msg: 'Unable to delete spare!',
            error: error.message
        })
    }
}
