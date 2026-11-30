
import 'dotenv/config'
import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import wrenchModel from '../models/wrenchModel.js'

const createAdmin = async () => {

    try {

        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URL)

        const email = process.env.ADMIN_EMAIL

        const password = process.env.ADMIN_PASSWORD

        const phone = process.env.ADMIN_PHONE

        if (!email || !password || !phone) {
            throw new Error('Admin environment variables are missing!')
        }

        // Check whether this email already exists
        const existingAdmin = await wrenchModel.findOne({
            useremail: email.toLowerCase()
        })

        if (existingAdmin) {

            console.log('This email already exists. Check its account role.')

            return

        }

        // Hash admin password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Create admin account
        await wrenchModel.create({

            username: 'WrenchHub Admin',

            useremail: email.toLowerCase(),

            userphone: phone,

            userpassword: hashedPassword,

            userrole: 'admin'

        })

        console.log('Admin account created successfully!')

    } catch (error) {

        console.log('Admin Creation Error:', error.message)

    } finally {

        await mongoose.disconnect()

    }

}

createAdmin()
