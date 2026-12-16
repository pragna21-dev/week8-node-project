require("dotenv").config(); //reads your .env file.
const mysql = require("mysql2");

// const connection = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     password: 'xxx',
//     database: 'fresher_db'
// });
const connection = mysql.createConnection({
  //read from env file
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});
   console.log('MySQL connected successfully!');
connection.connect();
