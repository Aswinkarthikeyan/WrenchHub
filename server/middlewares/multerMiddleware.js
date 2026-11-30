
import multer from 'multer'
import path from 'path'
import fs from 'fs'

// Create uploads folder if it doesn't exist
const uploadPath = path.join(process.cwd(), 'uploads')

fs.mkdirSync(uploadPath, { recursive: true })

// Decide where and how to store uploaded images
const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, uploadPath)
    },

    filename: (req, file, cb) => {

        const uniqueName = Date.now() + '-' +
            Math.round(Math.random() * 1E9) +
            path.extname(file.originalname)

        cb(null, uniqueName)
    }

})

// Allow only image files
const fileFilter = (req, file, cb) => {

    const allowedTypes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/webp'
    ]

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true)
    } else {
        cb(new Error('Only JPG, JPEG, PNG and WEBP images are allowed!'))
    }
}

// Configure Multer
const upload = multer({

    storage: storage,

    fileFilter: fileFilter,

    limits: {
        fileSize: 5 * 1024 * 1024
    }

})

export default upload
