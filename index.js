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