const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');
const connection = require('./utils/connection-db');
const userRoutes = require('./routes/userRoutes');

const user = require('./models/users');

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')))
app.get('/', (req, res)=>{
    res.sendFile(path.join(__dirname, 'public', 'signup.html')); 
})
app.use('/user', userRoutes);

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
