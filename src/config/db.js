const mysql = require('mysql2/promise');

const pool = mysql.createPool(
    {
        host : "localhost",
        user : "root",
        passoword : "senai",
        database : "twitter"
    }
);

module.exports = pool;