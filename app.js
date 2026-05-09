const express = require("express");


const app =new express();
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const mongoSanitize = require("express-mongo-sanitize");
const hpp = require("hpp");
const path = require("path");
const cors = require("cors");
const mongoose = require("mongoose");
const cookieParser = require('cookie-parser');
 const dotENV = require("dotenv");
const router = require("./routes/api");

dotENV.config();
const connectDB = require("./config/db");

const errorHandler = require('./middlewares/errorMiddleware.js');
const notFound = require('./middlewares/notFoundMiddleware.js');

const authRoutes = require('./routes/authRoutes.js');
const userRoutes = require('./routes/userRoutes.js');
const newsRoutes = require('./routes/newsRoutes.js');
const categoryRoutes = require('./routes/categoryRoutes.js');
const contactRoutes = require('./routes/contactRoutes.js');


app.use(cookieParser());
app.use(hpp());
app.use(express.json({limit: "50mb"}));
app.use(express.urlencoded({
    limit: "50mb",
    extended: true
}));


app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  credentials: true
}));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

//api call 
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'News Portal Backend API is running'
  });
});

//create login & register
app.use('/api/auth', authRoutes);
// update users account 
app.use('/api/users', userRoutes);
//create news all
app.use('/api/news', newsRoutes);
//create category
app.use('/api/categories', categoryRoutes);
//create contact
app.use('/api/contact', contactRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
connectDB();
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})



module.exports =app;