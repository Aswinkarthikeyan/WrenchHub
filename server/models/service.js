
import mongoose from 'mongoose'

const serviceSchema = new mongoose.Schema({

    servicetitle: {
        type: String,
        required: true,
        trim: true
    },

    serviceprice: {
        type: Number,
        required: true,
        min: 0
    },

    servicedescription: {
        type: String,
        required: true,
        trim: true
    },

    serviceimage: {
        type: String,
        required: true
    }

}, {
    timestamps: true
})

// Explicitly use the "services" MongoDB collection
const serviceModel = mongoose.model(
    'Service',
    serviceSchema,
    'services'
)

export default serviceModel
