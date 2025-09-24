import mysql from "mysql2";
import dotenv from 'dotenv'

// const db = mysql.createConnection({
//   host: process.env.DB_HOST,
//   user: process.env.BD_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME
// });

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "funny5070@#",
  database: "ennesterdesign"
});


db.connect((err) => {
  if (err) {
    console.error("Error connecting to MySQL:", err);
    return;
  }
  console.log("✅ MySQL connected");
});

export default db;