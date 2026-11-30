
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import wrenchModel from '../models/wrenchModel.js'


// ================= REGISTER =================

export const register = async (req, res) => {

    try {

        const {
            username,
            useremail,
            userphone,
            userpassword
        } = req.body

        // Check empty fields
        if (!username || !useremail || !userphone || !userpassword) {
            return res.status(400).json({
                msg: "Please fill the fields!"
            })
        }

        // Password validation
        if (userpassword.length < 8) {
            return res.status(400).json({
                msg: "Password must be 8+ Characters!"
            })
        }

        // Normalize email
        const email = useremail.trim().toLowerCase()

        // Check existing email or phone
        const existingUser = await wrenchModel.findOne({
            $or: [
                { useremail: email },
                { userphone }
            ]
        })

        if (existingUser) {
            return res.status(409).json({
                msg: "Email or Phone Number already exists!"
            })
        }

        // Hash password
        const hashPassword = await bcrypt.hash(userpassword, 10)

        // Always register as CUSTOMER
        await wrenchModel.create({
            username,
            useremail: email,
            userphone,
            userpassword: hashPassword,
            userrole: 'customer'
        })

        return res.status(201).json({
            msg: "User Registered with WrenchHub!"
        })

    } catch (error) {

        console.log(`Register Error: ${error.message}`)

        return res.status(500).json({
            msg: "Something Went Wrong!"
        })

    }
}



// ================= LOGIN =================

export const login = async (req, res) => {

    try {

        const { useremail, userpassword } = req.body

        // Check empty fields
        if (!useremail || !userpassword) {
            return res.status(400).json({
                msg: "Please fill the fields!"
            })
        }

        // Find user
        const email = useremail.trim().toLowerCase()

        const checkUser = await wrenchModel.findOne({
            useremail: email
        })

        if (!checkUser) {
            return res.status(401).json({
                msg: "Invalid Email or Password!"
            })
        }

        // Compare password
        const checkPassword = await bcrypt.compare(
            userpassword,
            checkUser.userpassword
        )

        if (!checkPassword) {
            return res.status(401).json({
                msg: "Invalid Email or Password!"
            })
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: checkUser._id,
                role: checkUser.userrole
            },
            process.env.JWT_SECRET_KEY,
            {
                expiresIn: "1d"
            }
        )

        // Send only necessary user information
        return res.status(200).json({

            msg: "Welcome to WrenchHub!",

            token,

            role: checkUser.userrole,

            user: {
                id: checkUser._id,
                username: checkUser.username,
                useremail: checkUser.useremail,
                userrole: checkUser.userrole
            }

        })

    } catch (error) {

        console.log(`Login Error: ${error.message}`)

        return res.status(500).json({
            msg: "Something went wrong!"
        })

    }
}


export const users = async(req, res) =>{
    try {
        // const getUsers = await wrenchModel.findOne({checkUser})
    } catch (error) {
        
    }
}