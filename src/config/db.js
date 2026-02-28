const Mysql = require('mysql2')
require('dotenv').config()

const db = Mysql.createPool(process.env.DATABASE_URL)

db.getConnection((err) => {
  if (err) {
    console.error("TiDB connection failed:", err)
    process.exit(1)
  }
  console.log("TiDB connected successfully")
})

module.exports = db
