const express = require('express');
const mongoose = require('mongoose');
const bookRoutes = require('./routes/books.js');
const cors = require('cors')

const app = express();
const PORT = 3000;

//Middleware - parse JSON bodies
app.use(express.json());
app.use(cors());

//MongoDB Connection
mongoose.connect("mongodb+srv://nisal:nisal123@af-final.ynaziki.mongodb.net/")
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.error('MongoDB Connection error : ', err));

//Mount Routes 
app.use('/api/books', bookRoutes);

//Start Server 
app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`)
});