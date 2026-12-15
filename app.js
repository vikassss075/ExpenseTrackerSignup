const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');
const connection = require('./utils/connection-db');
const userRoutes = require('./routes/userRoutes');
const expenseRoutes = require('./routes/expenseRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const premiumRoutes = require('./routes/premiumRoutes');


require('./models');

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')))
app.get('/', (req, res)=>{
    res.sendFile(path.join(__dirname, 'public', 'signup.html')); 
})
app.use('/user', userRoutes);
app.use('/expenses', expenseRoutes);
app.use('/payment', paymentRoutes);
app.use('/premium', premiumRoutes);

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
