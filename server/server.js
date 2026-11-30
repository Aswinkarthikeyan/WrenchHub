import cors from 'cors'
import express from 'express'
import dotenv from 'dotenv'
import path from 'path'

import wrenchRoute from './routes/wrenchROute.js'
import CONNECT_DB from './config/db.js'

dotenv.config()

const app = express()

// Connect MongoDB
CONNECT_DB()

// Middlewares
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Serve uploaded images
app.use(
    '/uploads',
    express.static(path.join(process.cwd(), 'uploads'))
)

// API routes
app.use('/api/auth', wrenchRoute)

// Server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server Connected to http://localhost:${PORT}`)
})
