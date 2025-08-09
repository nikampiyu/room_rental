const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors');

// Load env variables
dotenv.config();

// Connect to DB
connectDB();

// Initialize Express app
const app = express();

// Middleware
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.use(cors({
  origin: 'http://localhost:5173',  // frontend Vite dev server
  credentials: true,
}));

// Routes
const userRoutes = require('./routes/userRoutes'); // <-- move this after app is declared
app.use('/api/users', userRoutes);

// Base route
app.get('/', (req, res) => {
  res.send('API is running...');
});

const roomRoutes = require('./routes/roomRoutes');

app.use('/api/rooms', roomRoutes);

const visitRoutes = require('./routes/visitRoutes');

app.use('/api/visits', visitRoutes);

const adminRoutes = require('./routes/adminRoutes');
app.use('/api/admin', adminRoutes);


// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
