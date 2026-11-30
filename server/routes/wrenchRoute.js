
import express from 'express'

import { login, register } from '../controllers/wrenchController.js'

import {
    addSpare,
    getSpares,
    updateSpare,
    deleteSpare
} from '../controllers/spareController.js'

import {
    addService,
    service,
    updateService,
    deleteService
} from '../controllers/serviceController.js'

import upload from '../middlewares/multerMiddleware.js'

const wrenchRoute = express.Router()

// REGISTER AND LOGIN
wrenchRoute.post('/register', register)
// http://localhost:5000/api/auth/register

wrenchRoute.post('/login', login)
// http://localhost:5000/api/auth/login


// SERVICES
wrenchRoute.post('/addservice', upload.single('image'), addService)
// http://localhost:5000/api/auth/addservice

wrenchRoute.get('/services', service)
// http://localhost:5000/api/auth/services

wrenchRoute.put('/updateservice/:id', upload.single('image'), updateService)
// http://localhost:5000/api/auth/updateservice/:id

wrenchRoute.delete('/deleteservice/:id', deleteService)
// http://localhost:5000/api/auth/deleteservice/:id


// SPARES
wrenchRoute.post('/addspare', upload.single('image'), addSpare)
// http://localhost:5000/api/auth/addspare

wrenchRoute.get('/spares', getSpares)
// http://localhost:5000/api/auth/spares

wrenchRoute.put('/updatespare/:id', upload.single('image'), updateSpare)
// http://localhost:5000/api/auth/updatespare/:id

wrenchRoute.delete('/deletespare/:id', deleteSpare)
// http://localhost:5000/api/auth/deletespare/:id

export default wrenchRoute
