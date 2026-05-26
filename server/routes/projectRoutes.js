const express = require('express');
const multer = require('multer');
const path = require('path');
const { ensureAuthenticated } = require('../middleware/authMiddleware');
const { getAllProjects, createProject, updateProject, deleteProject } = require('../controllers/projectController');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `project_${timestamp}${ext}`);
  }
});

const upload = multer({ storage, limits: { fileSize: 3 * 1024 * 1024 } });
const router = express.Router();

router.get('/', getAllProjects);
router.post('/', ensureAuthenticated, upload.single('image'), createProject);
router.put('/:id', ensureAuthenticated, upload.single('image'), updateProject);
router.delete('/:id', ensureAuthenticated, deleteProject);

module.exports = router;
