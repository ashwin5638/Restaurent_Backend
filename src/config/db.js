const Mysql = require('mysql2')
require('dotenv').config()

const db = Mysql.createPool(process.env.DATABASE_URL)

db.getConnection((err, connection) => {
  if (err) {
    console.error("TiDB connection failed:", err)
    console.warn('Server will continue without database-dependent routes until DB is reachable.')
    return
  }
  console.log("TiDB connected successfully")

  // Auto-create bookings table if it doesn't exist
  const createBookingsTable = `
    CREATE TABLE IF NOT EXISTS bookings (
      id INT PRIMARY KEY AUTO_INCREMENT,
      user_id INT NOT NULL,
      booking_date DATE NOT NULL,
      booking_time VARCHAR(10) NOT NULL,
      guests INT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `
  connection.query(createBookingsTable, (err) => {
    if (err) {
      console.error("Failed to create bookings table:", err.message)
    } else {
      console.log("Bookings table ready")
    }
    connection.release()
  })
})

module.exports = db
