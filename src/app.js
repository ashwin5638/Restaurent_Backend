const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')
require('dotenv').config()

const authRoutes = require('./routes/authRoutes')
const bookingRoutes = require('./routes/bookingRoutes')
const { errorHandler, notFound } = require('./middleware/errorMiddleware')

const app = express()


app.use(express.json())
app.use(cors())


app.get('/menu', (req, res) => {
  try {
    const filePath = path.join(__dirname, '..', 'data', 'data.json')
    const menuData = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
    res.json(menuData)
  } catch (e) {
    res.status(500).json({ error: 'Failed to load menu' })
  }
})


app.use('/', authRoutes)
app.use('/', bookingRoutes)


app.use(notFound)
app.use(errorHandler)

module.exports = app
