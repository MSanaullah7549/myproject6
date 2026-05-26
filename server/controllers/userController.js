const pool = require('../config/db');

async function getProfile(req, res) {
  try {
    const [rows] = await pool.query('SELECT id, username, email, profile_image FROM users WHERE id = ?', [req.userId]);
    if (!rows.length) return res.status(404).json({ message: 'User not found.' });
    const user = rows[0];
    res.json({ user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not load profile.' });
  }
}

async function updateProfile(req, res) {
  const { username, email } = req.body;
  if (!username || !email) {
    return res.status(400).json({ message: 'Username and email are required.' });
  }

  try {
    await pool.query('UPDATE users SET username = ?, email = ? WHERE id = ?', [username.trim(), email.trim(), req.userId]);
    res.json({ message: 'Profile updated successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not update profile.' });
  }
}

async function uploadProfileImage(req, res) {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
  const imagePath = `/uploads/${req.file.filename}`;

  try {
    await pool.query('UPDATE users SET profile_image = ? WHERE id = ?', [imagePath, req.userId]);
    res.json({ message: 'Profile image uploaded successfully.', profile_image: imagePath });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not upload profile image.' });
  }
}

module.exports = { getProfile, updateProfile, uploadProfileImage };
