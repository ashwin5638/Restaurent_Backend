const db = require('../config/db')

const createBooking = (userId, bookingDate, bookingTime, guests) => {
  return new Promise((resolve, reject) => {
    const query = `
      INSERT INTO bookings (user_id, booking_date, booking_time, guests)
      VALUES (?, ?, ?, ?)
    `
    
    db.query(query, [userId, bookingDate, bookingTime, guests], (err, result) => {
      if (err) {
        console.error("Booking error:", err.message)
        reject(err)
      } else {
        resolve({ bookingId: result.insertId })
      }
    })
  })
}

module.exports = { createBooking }
