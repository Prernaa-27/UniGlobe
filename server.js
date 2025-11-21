const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const SavedCard = require('./models/SavedCard');

const app = express();

// Serve static files
app.use(express.static('public'));
app.use(bodyParser.json());
app.set('view engine', 'ejs');

// MongoDB connection
mongoose.connect('mongodb+srv://prernaabhargava24cse_db_user:prernaa_27@webdev.0xj1jyn.mongodb.net/')
  .then(() => console.log('MongoDB connected!'))
  .catch(err => console.error('MongoDB connection error:', err));

// Simulate a logged-in user (replace with session/user logic later)
const userId = "testuser@example.com";

// College cards data
const cards = [
  { collegeId: "mcgill", title: "McGill University", image: "/images/McGill.jpg", description: "Montreal, Canada" },
  { collegeId: "vit", title: "VIT University", image: "/images/vit.jpg", description: "Vellore, India" },
  { collegeId: "london", title: "Imperial College London", image: "/images/london.jpg", description: "London, UK" }
];

// ROUTES

// Home page
app.get('/', (req, res) => res.render('index', { cards, userId }));

// Dashboard (saved cards)
app.get('/dashboard', async (req, res) => {
  const savedCards = await SavedCard.find({ userId });
  res.render('dashboard', { savedCards });
});

// Browse Colleges
app.get('/browse-colleges', (req, res) => {
  res.render('browse_colleges');
});

// Community
app.get('/community', (req, res) => {
  res.render('community');
});

// Contact Us
app.get('/contact', (req, res) => {
  res.render('Contact_us'); // Match with your EJS file's exact name
});

// Login
app.get('/login', (req, res) => {
  res.render('login');
});

// Save card API
app.post('/save-card', async (req, res) => {
  const { collegeId, cardData } = req.body;
  const exists = await SavedCard.findOne({ userId, collegeId });
  if (!exists) await SavedCard.create({ userId, collegeId, cardData });
  res.json({ success: true });
});

// Remove (unsave) card API
app.post('/remove-card', async (req, res) => {
  const { collegeId } = req.body;
  await SavedCard.deleteOne({ userId, collegeId });
  res.json({ success: true });
});

// Start server
app.listen(3000, () => console.log('Server running on http://localhost:3000'));
