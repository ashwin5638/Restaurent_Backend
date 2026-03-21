const express = require('express')
const cors = require('cors')
require('dotenv').config()

const authRoutes = require('./routes/authRoutes')
const bookingRoutes = require('./routes/bookingRoutes')
const { errorHandler, notFound } = require('./middleware/errorMiddleware')

const app = express()


app.use(express.json())
app.use(cors())


app.use('/', authRoutes)
app.use('/', bookingRoutes)


app.use(notFound)
app.use(errorHandler)

module.exports = app
