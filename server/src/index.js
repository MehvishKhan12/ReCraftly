require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const uploadRoutes = require('./routes/upload.route');
const commentRoutes = require('./routes/comment.route');
const adminRoutes = require('./routes/admin.route');
const authController = require('./controllers/auth.controller');
const User = require('./models/user.model'); // For temporary admin creation

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Temporary route to create an admin user (REMOVE IN PRODUCTION)
app.post('/api/admin/create', async (req, res) => {
  try {
    const { username, password } = req.body;
    const existingAdmin = await User.findOne({ username: process.env.ADMIN_USERNAME, role: 'admin' });
    if (existingAdmin) {
      return res.status(409).json({ message: 'Admin user already exists.' });
    }
    const adminUser = new User({
      username: process.env.ADMIN_USERNAME,
      password: process.env.ADMIN_PASSWORD,
      role: 'admin'
    });
    await adminUser.save();
    res.status(201).json({ message: 'Admin user created successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error creating admin user', error: error.message });
  }
});

app.post('/api/admin/login', authController.adminLogin);

app.get('/', (req, res) => {
  res.send('Hello from ReCraftly Backend!');
});

app.use('/upload', uploadRoutes);
app.use('/comments', commentRoutes);

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});