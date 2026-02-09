const express = require('express');
const app = express();
const connectDB = require('./src/database/db');
const authRoutes = require('./src/routes/auth');
const productRoutes = require('./src/routes/product');
const cartRoutes = require('./src/routes/cart');
const orderRoutes = require('./src/routes/order');
const cookieParser = require('cookie-parser');
require('dotenv').config();

connectDB();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/auth', authRoutes);
app.use('/product', productRoutes);
app.use('/cart', cartRoutes);
app.use('/order', orderRoutes);
app.use(cookieParser());

app.listen(process.env.PORT,()=>{
    console.log("Server is running on port " + process.env.PORT);
})