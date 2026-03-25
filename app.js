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

app.use(cookieParser());
app.use(hpp());
app.use(express.json({limit: "50mb"}));
app.use(express.urlencoded({limit: "50mb"}));



//api call 

app.use("/api/v1" , router);

const PORT = process.env.PORT || 6000;
connectDB();
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})



module.exports =app;