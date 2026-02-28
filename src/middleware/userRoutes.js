const express = require('express')
const { getProfile } = require('../controllers/userController')
const { authentication } = require('./authMiddleware')

const router = express.Router()

router.get('/profile', authentication, getProfile)

module.exports = router
