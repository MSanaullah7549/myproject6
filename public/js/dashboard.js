document.addEventListener('DOMContentLoaded', () => {
  const profileImage = document.getElementById('dashboardProfileImage');
  const dashboardUsername = document.getElementById('dashboardUsername');
  const dashboardEmail = document.getElementById('dashboardEmail');
  const dashboardEmailInput = document.getElementById('dashboardEmailInput');
  const dashboardName = document.getElementById('dashboardName');
  const projectCountEl = document.getElementById('projectCount');
  const messageCountEl = document.getElementById('messageCount');
  const logoutButton = document.getElementById('logoutBtn');
  const profileForm = document.getElementById('profileForm');
  const profileImageForm = document.getElementById('profileImageForm');
  const projectForm = document.getElementById('projectForm');
  const projectsTableBody = document.getElementById('projectsTableBody');
  const messagesTableBody = document.getElementById('messagesTableBody');
  const refreshProjectsButton = document.getElementById('refreshProjects');
  const refreshMessagesButton = document.getElementById('refreshMessages');

  const authLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    window.location.href = 'login.html';
  };

  const fetchProfile = async () => {
    try {
      const response = await fetch('/api/user/profile', { credentials: 'include' });
      if (!response.ok) throw new Error('Unauthorized');
      const { user } = await response.json();
      dashboardUsername.textContent = user.username;
      dashboardEmail.textContent = user.email;
      dashboardEmailInput.value = user.email;
      dashboardName.value = user.username;
      profileImage.src = user.profile_image || 'images/user-placeholder.svg';
    } catch (error) {
      authLogout();
    }
  };

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects');
      if (!response.ok) throw new Error('Unable to load projects');
      const { projects } = await response.json();
      projectCountEl.textContent = projects.length;
      projectsTableBody.innerHTML = projects.length ? projects.map(project => `
        <tr>
          <td>${project.title}</td>
          <td>${project.technologies}</td>
          <td>
            <button class="btn btn-sm btn-danger btn-delete-project" data-id="${project.id}">Delete</button>
          </td>
        </tr>
      `).join('') : '<tr><td colspan="3" class="text-center">No projects available.</td></tr>';
      document.querySelectorAll('.btn-delete-project').forEach(button => {
        button.addEventListener('click', async () => {
          const projectId = button.dataset.id;
          if (!confirm('Delete this project?')) return;
          await fetch(`/api/projects/${projectId}`, { method: 'DELETE', credentials: 'include' });
          fetchProjects();
        });
      });
    } catch (error) {
      projectsTableBody.innerHTML = '<tr><td colspan="3" class="text-center text-danger">Unable to load projects.</td></tr>';
    }
  };

  const fetchMessages = async () => {
    try {
      const response = await fetch('/api/contact', { credentials: 'include' });
      if (!response.ok) throw new Error('Unable to load messages');
      const { contacts } = await response.json();
      messageCountEl.textContent = contacts.length;
      messagesTableBody.innerHTML = contacts.length ? contacts.map(contact => `
        <tr>
          <td>${contact.name}</td>
          <td>${contact.subject}</td>
          <td>${contact.email}</td>
          <td><button class="btn btn-sm btn-outline-danger btn-delete-message" data-id="${contact.id}">Delete</button></td>
        </tr>
      `).join('') : '<tr><td colspan="4" class="text-center">No messages found.</td></tr>';
      document.querySelectorAll('.btn-delete-message').forEach(button => {
        button.addEventListener('click', async () => {
          const contactId = button.dataset.id;
          if (!confirm('Delete this message?')) return;
          await fetch(`/api/contact/${contactId}`, { method: 'DELETE', credentials: 'include' });
          fetchMessages();
        });
      });
    } catch (error) {
      messagesTableBody.innerHTML = '<tr><td colspan="4" class="text-center text-danger">Unable to load messages.</td></tr>';
    }
  };

  const handleProfileSave = async event => {
    event.preventDefault();
    const payload = {
      username: dashboardName.value.trim(),
      email: dashboardEmailInput.value.trim()
    };
    await fetch('/api/user/profile', {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    fetchProfile();
  };

  const handleProfileImageUpload = async event => {
    event.preventDefault();
    const fileInput = document.getElementById('profileImageInput');
    if (!fileInput.files.length) return;
    const formData = new FormData();
    formData.append('profileImage', fileInput.files[0]);
    const response = await fetch('/api/user/profile-image', {
      method: 'POST',
      credentials: 'include',
      body: formData
    });
    if (response.ok) {
      const { profile_image } = await response.json();
      profileImage.src = profile_image;
      fileInput.value = '';
    }
  };

  const handleCreateProject = async event => {
    event.preventDefault();
    const formData = new FormData();
    formData.append('title', document.getElementById('projectTitle').value.trim());
    formData.append('technologies', document.getElementById('projectTech').value.trim());
    formData.append('description', document.getElementById('projectDescription').value.trim());
    formData.append('githubLink', document.getElementById('projectGithub').value.trim());
    formData.append('liveDemo', document.getElementById('projectLive').value.trim());
    const image = document.getElementById('projectImage').files[0];
    if (image) formData.append('image', image);
    const response = await fetch('/api/projects', {
      method: 'POST',
      credentials: 'include',
      body: formData
    });
    if (response.ok) {
      document.getElementById('projectForm').reset();
      fetchProjects();
    }
  };

  if (logoutButton) logoutButton.addEventListener('click', authLogout);
  if (profileForm) profileForm.addEventListener('submit', handleProfileSave);
  if (profileImageForm) profileImageForm.addEventListener('submit', handleProfileImageUpload);
  if (projectForm) projectForm.addEventListener('submit', handleCreateProject);
  if (refreshProjectsButton) refreshProjectsButton.addEventListener('click', fetchProjects);
  if (refreshMessagesButton) refreshMessagesButton.addEventListener('click', fetchMessages);

  fetchProfile();
  fetchProjects();
  fetchMessages();
});
