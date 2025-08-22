const User = require('../models/user.model');
const Upload = require('../models/upload.model');
const Comment = require('../models/comment.model');

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password'); // Exclude admin and password
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.role === 'admin') {
      return res.status(403).json({ message: 'Cannot delete admin user' });
    }

    await user.deleteOne();
    // Optionally, delete all uploads and comments by this user
    await Upload.deleteMany({ author: user.username }); // Assuming author field matches username
    // Note: Deleting comments associated with uploads by this user would require more complex logic

    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user', error: error.message });
  }
};

const deleteUpload = async (req, res) => {
  try {
    const { id } = req.params;
    const upload = await Upload.findById(id);

    if (!upload) {
      return res.status(404).json({ message: 'Upload not found' });
    }

    await upload.deleteOne();
    await Comment.deleteMany({ upload: id }); // Delete associated comments

    res.status(200).json({ message: 'Upload deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting upload', error: error.message });
  }
};

module.exports = {
  getAllUsers,
  deleteUser,
  deleteUpload
};