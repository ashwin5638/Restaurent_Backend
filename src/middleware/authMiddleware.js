const jwt = require('jsonwebtoken')

const authentication = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({ message: 'unauthorized' })
  }

  try {
    const token = authHeader.split(' ')[1]
    const verifyToken = jwt.verify(token, process.env.JWT_SECRET)
    req.userId = verifyToken.userId
    next()
  } catch (e) {
    return res.status(401).json({ message: 'unauthorized' })
  }
}

module.exports = { authentication }
