const mongoose = require('mongoose');
require('dotenv').config();

const Position = require('./Models/Positions');

const positions = [
    {
    product: "CNC",
    name: "EVEREADY",
    qty: 2,
    avg: 316.27,
    price: 312.35,
    net: "+0.58%",
    day: "-1.24%",
    isLoss: true,
  },
  {
    product: "CNC",
    name: "JUBLFOOD",
    qty: 1,
    avg: 3124.75,
    price: 3082.65,
    net: "+10.04%",
    day: "-1.35%",
    isLoss: true,
  },
];

// Connect and seed
mongoose.connect(process.env.MONGO_URL)
    .then(async () => {
        console.log('MongoDB Connected!');

        // Clear existing holdings
        await Position.deleteMany({});
        console.log('Cleared existing data!');

        // Insert new holdings
        await Position.insertMany(positions);
        console.log('Data inserted successfully!');

        // Disconnect
        mongoose.disconnect();
        console.log('MongoDB Disconnected!');
    })
    .catch((err) => {
        console.log('Error!', err);
    });