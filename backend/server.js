const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const creatureRoutes = require('./routes/creatures');

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(session({
  secret: 'mysecret123',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true }
}));

// Connect to MongoDB
mongoose.connect('mongodb+srv://ibi:ibi@creature.p8mprro.mongodb.net/?appName=creature')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

// Routes
app.use('/auth', authRoutes);
app.use('/creatures', creatureRoutes);

app.listen(5000, () => console.log('Server running on port 5000'));
