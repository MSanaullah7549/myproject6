const express = require('express');
const multer = require('multer');
const path = require('path');
const { ensureAuthenticated } = require('../middleware/authMiddleware');
const { getProfile, updateProfile, uploadProfileImage } = require('../controllers/userController');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `profile_${req.userId}_${timestamp}${ext}`);
  }
});

const upload = multer({ storage, limits: { fileSize: 2 * 1024 * 1024 } });

const router = express.Router();
router.get('/profile', ensureAuthenticated, getProfile);
router.put('/profile', ensureAuthenticated, updateProfile);
router.post('/profile-image', ensureAuthenticated, upload.single('profileImage'), uploadProfileImage);

module.exports = router;
