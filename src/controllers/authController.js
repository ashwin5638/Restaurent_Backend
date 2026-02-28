const bcrypt = require('bcrypt')
const db = require('../config/db')
const { generateToken } = require('../utils/token')

const register = async (req, res) => {
  const { username, email, number, password } = req.body

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'Missing required fields' })
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10)
    const query = `
      INSERT INTO users (username, email, number, password)
      VALUES (?, ?, ?, ?)
    `
    
    db.query(query, [username, email, number, hashedPassword], (err, result) => {
      if (err) {
        console.log(`error ${err.message}`)
        
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ message: 'Email already exists' })
        }
        return res.status(500).json({ error: 'database error' })
      }
      
      return res.status(201).json({
        message: 'user registered successfully',
      })
    })
  } catch (error) {
    return res.status(500).json({ error: 'internal server error' })
  }
}

const login = (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'Missing required fields' })
  }

  const query = `SELECT id, password FROM users WHERE email = ?`

  db.query(query, [email], async (err, result) => {
    if (err) {
      console.log(`error ${err.message}`)
      return res.status(500).json({ error: 'database error' })
    }

    if (result.length === 0) {
      return res.status(400).json({ message: 'invalid email or password' })
    }

    const user = result[0]
    const isPasswordMatch = await bcrypt.compare(password, user.password)

    if (!isPasswordMatch) {
      return res.status(400).json({ message: 'invalid email or password' })
    }

    const token = generateToken(user.id)

    return res.status(200).json({
      message: 'login successful',
      token
    })
  })
}

module.exports = { register, login }
