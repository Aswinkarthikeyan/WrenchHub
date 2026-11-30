import mongoose from 'mongoose'

const spareSchema = new mongoose.Schema({

    sparetitle: {
        type: String,
        required: true,
        trim: true
    },

    sparedescription: {
        type: String,
        required: true,
        trim: true
    },

    spareprice: {
        type: Number,
        required: true,
        min: 0
    },

    spareimage: {
        type: String,
        required: true
    }

}, { timestamps: true })

const spareModel = mongoose.model('Spare', spareSchema, 'spares')

export default spareModel