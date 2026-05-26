const pool = require('../config/db');

async function submitContact(req, res) {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  try {
    await pool.query('INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)', [name.trim(), email.trim(), subject.trim(), message.trim()]);
    res.status(201).json({ message: 'Contact message saved successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
}

async function getContacts(req, res) {
  try {
    const [contacts] = await pool.query('SELECT id, name, email, subject, message, created_at FROM contacts ORDER BY created_at DESC');
    res.json({ contacts });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to load contacts.' });
  }
}

async function deleteContact(req, res) {
  const contactId = Number(req.params.id);
  if (!contactId) {
    return res.status(400).json({ message: 'Invalid contact ID.' });
  }

  try {
    const [result] = await pool.query('DELETE FROM contacts WHERE id = ?', [contactId]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Contact not found.' });
    }
    res.json({ message: 'Contact deleted successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to delete contact.' });
  }
}

module.exports = { submitContact, getContacts, deleteContact };
