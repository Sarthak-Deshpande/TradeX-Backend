require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Holding = require('./Models/Holdings');
const Position = require('./Models/Positions');
const Order = require('./Models/Orders');

const AuthRouter = require('./Routes/AuthRouter');

const PORT = process.env.PORT || 3002;
const dbURL = process.env.MONGO_URL;

const app = express();

// Middleware
app.use(cors({
    origin: [
        'http://localhost:3000',
        'https://tradex-frontend.onrender.com'
    ],
    credentials: true
}));

app.use('/auth', AuthRouter);

app.get('/allHoldings', async (req, res) => {
    let allHoldings = await Holding.find({});
    res.json(allHoldings);
});

app.get('/allPositions', async (req, res) => {
    let allPositions = await Position.find({});
    res.json(allPositions);
});

app.post('/newOrder', async (req, res) => {
    try {
        let newOrder = new Order({
            name: req.body.name,
            qty: req.body.qty,
            price: req.body.price,
            mode: req.body.mode,
        });
        await newOrder.save();
        res.send("Order saved successfully!");
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.get('/allOrders', async (req, res) => {
    try {
        let allOrders = await Order.find({}).sort({ createdAt: -1 });
        res.json(allOrders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

mongoose.connect(dbURL)
    .then(() => {
        console.log("MongoDB Connected!");
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT || 3002}`);
        });
    })
    .catch((err) => {
        console.log("MongoDB connection error!", err);
    });

