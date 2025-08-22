const express = require('express');
const router = express.Router();
const { protect, authorizeAdmin } = require('../middleware/auth');
const adminController = require('../controllers/admin.controller');

// All admin routes will be protected and only accessible by admins
router.use(protect, authorizeAdmin);

router.get('/users', adminController.getAllUsers);
router.delete('/users/:id', adminController.deleteUser);
router.delete('/uploads/:id', adminController.deleteUpload);

module.exports = router;