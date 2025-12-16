const mysql = require('mysql');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '12345678',
    database:'CA2_db'
});

db.connect(err => {
    if (err) {
        console.error('Database connection is failed:', err.message);
        return;
    }
    console.log('MySQL connected successfully');

});

module.exports = db;