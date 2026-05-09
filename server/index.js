const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
require('dotenv').config();

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/healthcheck', (req, res) => {
  res.json({ status: 'ok', message: 'OmOm Fitness API is running' });
});

// Use routes
app.use('/api', require('./routes/api'));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
