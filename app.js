const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');
const connection = require('./utils/connection-db');

const user = require('./models/users');

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')))

const startServer = async () => {
    try {
        await connection.sync();
        app.listen(3000, () => {
            console.log('Database synced and server is running');
        });
    } catch (error) {
        console.log(error.message);
    }
};

startServer();
