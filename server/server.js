const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();

// 1. MIDDLEWARE (Sabse upar hona chahiye)
app.use(cors({
  origin: true, // Ye har port (3003, 3006, etc.) ko allow karega
  credentials: true
}));
app.use(express.json());
app.use(morgan('dev'));

// 2. DATABASE CONNECTION
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce')
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.log('❌ MongoDB Connection Error:', err));

// 3. ADMIN RESET ROUTE (Fix for Login)
app.get('/api/reset-admin-access', async (req, res) => {
  try {
    const User = require('./models/User'); 
    const myEmail = "admin@test.com"; 
    const myPassword = "Password123"; 
    const hashedPassword = await bcrypt.hash(myPassword, 10);

    await User.deleteMany({ role: 'admin' });

    const newAdmin = await User.create({
      name: "Admin",
      email: myEmail,
      password: hashedPassword,
      role: 'admin'
    });

    console.log("✅ New Admin Created:", newAdmin);
    res.send("<h1>Success!</h1><p>Admin create ho gaya hai. Ab Login try karein.</p>");
  } catch (err) {
    res.status(500).send("Error: " + err.message);
  }
});

// 4. ROUTES (Inhein check karein ke ye files exist karti hain)
// Agar error aaye to in lines ko comment (//) kar dein
try {
    app.use('/api/users', require('./routes/userRoutes'));
    app.use('/api/products', require('./routes/productRoutes'));
} catch (e) {
    console.log("Routes import error: ", e.message);
}

// 5. SERVER START
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});