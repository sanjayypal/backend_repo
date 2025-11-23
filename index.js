const express = require('express');
const cors = require('cors');
const { config } = require('./config/config');
const connectToDatabase = require('./database/db');

const app = express();
const PORT = config.port;

// --- Middlewares ---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  next();
});

const corsOptions = {
  origin: ['http://localhost:5173','http://localhost:5173/'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  credentials: true,
};

app.use(cors(corsOptions));

// --- Routes ---
const bannerRoutes = require('./src/Banner/route');
const userRoutes = require('./src/Users/route');

bannerRoutes(app);
userRoutes(app);

// --- Health Route ---
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', message: 'Server is healthy ✅' });
});

// --- Connect to DB and start server ---
connectToDatabase()
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ Failed to connect to MongoDB:", err);
    process.exit(1);
  });

module.exports = app;
