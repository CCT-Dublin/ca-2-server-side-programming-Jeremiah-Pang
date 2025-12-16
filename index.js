const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const csv =  require('csv-parser');
const helmet = require ('helmet');
const db = require('./database');

const app = express();
const PORT = 3000;

//Middleware
app.use(express.urlencoded({ extended: true}));
app.use(express.json());
app.use(helmet());
app.use(express.static('public'));

//Server check
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

//Database Table
db.query(`
CREATE TABLE IF NOT EXISTS mysql_table (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(20),
    last_name VARCHAR(20),
    email VARCHAR(100),
    phone VARCHAR(10),
    eircode VARCHAR(6)
)
`);

//Validation
function isValidRow(data) {
    return (
        /^[a-zA-Z0-9]{1,20}$/.test(data.first_name) &&
        /^[a-zA-Z0-9]{1,20}$/.test(data.last_name) &&
        /^\S+@\S+\.\S+$/.test(data.email) &&
        /^[0-9]{10}$/.test(data.phone) &&
        /^[0-9][a-zA-Z0-9]{5}$/.test(data.eircode)
    );
}

//Form Submission
app.post('/submit', (req, res) => {
    if (!isValidRow(req.body)) {
        return res.status(400).send('Invalid input data');
    }

    const { first_name, last_name, email, phone, eircode } = req.body;
    
    db.query(
        `INSERT INTO mysql_table
        (first_name, last_name, email, phone, eircode)
        VALUES (?, ?, ?, ?, ?)`,
        [first_name, last_name, email, phone, eircode]
    );

    res.send('Record inserted successfully');
});

//CSV upload
const upload = multer({ dest: 'uploads/csv_files/'});

app.post('/upload-csv', upload.single('csvFile'), (req, res) => {
    let rowNumber = 1;

    fs.createReadStream(req.file.path)
        .pipe(csv())
        .on('data', row => {
            rowNumber++;
            if(isValidRow(row)) {
                db.query(
                    `INSERT INTO mysql_table
                    (first_name, last_name, email, phone, eircode)
                    VALUES (? ,? ,? ,? ,?)`,
                    [row.first_name, row.last_name, row.email, row.phone, row.eircode]
                );
            } else {
                console.error(`Invalid row at line ${rowNumber}`);
            }
        })
        .on('end', () => {
            res.send('CSV processed successfully');
        });
});

//View Records
app.get('/records', (req, res) => {
    db.query('SELECT * FROM mysql_table', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});