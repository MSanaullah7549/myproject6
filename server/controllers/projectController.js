const pool = require('../config/db');

async function getAllProjects(req, res) {
  try {
    const [projects] = await pool.query('SELECT id, title, description, technologies, image, github_link AS githubLink, live_demo AS liveDemo FROM projects ORDER BY created_at DESC');
    res.json({ projects });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to fetch projects.' });
  }
}

async function createProject(req, res) {
  const { title, description, technologies, githubLink, liveDemo } = req.body;
  if (!title || !description || !technologies) {
    return res.status(400).json({ message: 'Title, description, and technologies are required.' });
  }

  const image = req.file ? `/uploads/${req.file.filename}` : '/images/project-placeholder.svg';

  try {
    await pool.query(
      'INSERT INTO projects (title, description, technologies, image, github_link, live_demo) VALUES (?, ?, ?, ?, ?, ?)',
      [title.trim(), description.trim(), technologies.trim(), image, githubLink?.trim() || '', liveDemo?.trim() || '']
    );
    res.status(201).json({ message: 'Project created successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not create project.' });
  }
}

async function updateProject(req, res) {
  const projectId = Number(req.params.id);
  const { title, description, technologies, githubLink, liveDemo } = req.body;
  if (!projectId || !title || !description || !technologies) {
    return res.status(400).json({ message: 'All project fields are required.' });
  }

  const image = req.file ? `/uploads/${req.file.filename}` : null;
  try {
    const updateFields = image
      ? [title.trim(), description.trim(), technologies.trim(), image, githubLink?.trim() || '', liveDemo?.trim() || '', projectId]
      : [title.trim(), description.trim(), technologies.trim(), githubLink?.trim() || '', liveDemo?.trim() || '', projectId];

    const query = image
      ? 'UPDATE projects SET title = ?, description = ?, technologies = ?, image = ?, github_link = ?, live_demo = ? WHERE id = ?'
      : 'UPDATE projects SET title = ?, description = ?, technologies = ?, github_link = ?, live_demo = ? WHERE id = ?';

    const [result] = await pool.query(query, updateFields);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Project not found.' });
    }

    res.json({ message: 'Project updated successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not update project.' });
  }
}

async function deleteProject(req, res) {
  const projectId = Number(req.params.id);
  if (!projectId) {
    return res.status(400).json({ message: 'Invalid project ID.' });
  }

  try {
    const [result] = await pool.query('DELETE FROM projects WHERE id = ?', [projectId]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Project not found.' });
    }
    res.json({ message: 'Project deleted successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not delete project.' });
  }
}

module.exports = { getAllProjects, createProject, updateProject, deleteProject };
