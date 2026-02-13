const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to your Compass/Local URI [cite: 12]
mongoose.connect('mongodb://localhost:27017/real_estate_db');

const PropertySchema = new mongoose.Schema({
    title: String,
    location: { type: String, index: true }, // Mandatory Index 
    price: Number
});

const Property = mongoose.model('properties', PropertySchema);

// CRUD: Create (Data Entry) [cite: 4, 17]
app.post('/add', async (req, res) => {
    const newProp = new Property(req.body);
    await newProp.save();
    res.send("Saved to MongoDB");
});

// CRUD: Read (Dashboard) [cite: 17]
app.get('/all', async (req, res) => {
    const data = await Property.find();
    res.json(data);
});

// Aggregation Pipeline ($match, $group) [cite: 6, 24]
app.get('/stats', async (req, res) => {
    const stats = await Property.aggregate([
        { $match: { price: { $gt: 1000 } } },
        { $group: { _id: "$location", total: { $sum: 1 } } }
    ]);
    res.json(stats);
});

app.listen(5000, () => console.log("Server running on port 5000"));