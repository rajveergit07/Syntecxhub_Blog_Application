require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware[cite: 1]
app.use(cors());
app.use(express.json()); 

// Database Connection[cite: 1]
mongoose.connect("mongodb+srv://admin:admin123@cluster0.nexcwcd.mongodb.net/blogDB")
    .then(() => console.log("MongoDB Connected!"))
    .catch(err => console.log(err));
// Test Route[cite: 1]
app.get('/', (req, res) => {
    res.send("Server is running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));