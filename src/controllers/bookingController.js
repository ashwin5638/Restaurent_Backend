const { createBooking } = require('../services/bookingService')

const bookTable = async (req, res) => {
  const { booking_date, booking_time, guests } = req.body

  if (!booking_date || !booking_time || !guests) {
    return res.status(400).json({ message: 'Missing required fields' })
  }

  try {
    const result = await createBooking(req.userId, booking_date, booking_time, guests)
    
    return res.status(201).json({
      message: 'Booking successful',
      bookingId: result.bookingId
    })
  } catch (error) {
    return res.status(500).json({ error: 'Database error' })
  }
}

module.exports = { bookTable }
