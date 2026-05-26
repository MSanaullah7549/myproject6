const express = require('express');
const { submitContact, getContacts, deleteContact } = require('../controllers/contactController');
const { ensureAuthenticated } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', submitContact);
router.get('/', ensureAuthenticated, getContacts);
router.delete('/:id', ensureAuthenticated, deleteContact);

module.exports = router;
