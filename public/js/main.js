document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('themeToggle');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');
  const navLogoutButton = document.getElementById('navLogoutButton');
  const projectSearch = document.getElementById('projectSearch');
  const projectCategory = document.getElementById('projectCategory');
  const projectGrid = document.getElementById('projectGrid');
  const projectModal = new bootstrap.Modal(document.getElementById('projectModal'));

  const typedWords = ['UI/UX Designer.', 'Node.js Developer.', 'Express API Creator.', 'MySQL Database Engineer.'];
  let typedIndex = 0;
  let typedChar = 0;
  const typedTextEl = document.getElementById('typedText');

  const updateTheme = colorMode => {
    document.body.classList.toggle('dark-mode', colorMode === 'dark');
    if (themeToggle) themeToggle.textContent = colorMode === 'dark' ? 'Light' : 'Dark';
  };

  const initTheme = () => {
    const saved = localStorage.getItem('portfolioTheme') || 'light';
    updateTheme(saved);
  };

  const typeEffect = () => {
    if (!typedTextEl) return;
    const current = typedWords[typedIndex];
    typedTextEl.textContent = current.slice(0, typedChar);
    typedChar++;
    if (typedChar > current.length) {
      typedIndex = (typedIndex + 1) % typedWords.length;
      typedChar = 0;
      setTimeout(typeEffect, 1200);
    } else {
      setTimeout(typeEffect, 80);
    }
  };

  const setActiveAuthState = async () => {
    const navProfileWrap = document.getElementById('navProfileWrap');
    const navAuthLinks = document.getElementById('navAuthLinks');
    const navLogoutWrap = document.getElementById('navLogoutWrap');
    const navProfileImage = document.getElementById('navProfileImage');
    const navUserName = document.getElementById('navUserName');

    try {
      const response = await fetch('/api/user/profile', { credentials: 'include' });
      if (!response.ok) throw new Error('Not authenticated');
      const { user } = await response.json();
      if (navProfileWrap && navAuthLinks && navLogoutWrap) {
        navAuthLinks.classList.add('d-none');
        navProfileWrap.classList.remove('d-none');
        navLogoutWrap.classList.remove('d-none');
        navProfileImage.src = user.profile_image || 'images/user-placeholder.svg';
        navUserName.textContent = user.username;
      }
    } catch {
      if (navProfileWrap && navAuthLinks && navLogoutWrap) {
        navProfileWrap.classList.add('d-none');
        navLogoutWrap.classList.add('d-none');
        navAuthLinks.classList.remove('d-none');
      }
    }
  };

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    window.location.href = 'login.html';
  };

  const handleContactSubmit = async event => {
    event.preventDefault();
    const payload = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      subject: document.getElementById('subject').value.trim(),
      message: document.getElementById('message').value.trim()
    };
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (response.ok) {
        contactStatus.textContent = data.message || 'Message sent successfully.';
        contactStatus.classList.remove('d-none', 'text-danger');
        contactStatus.classList.add('text-success');
        contactForm.reset();
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (error) {
      contactStatus.textContent = error.message || 'Unable to send message.';
      contactStatus.classList.remove('d-none');
      contactStatus.classList.add('text-danger');
    }
  };

  const openProjectModal = project => {
    document.getElementById('projectModalTitle').textContent = project.title;
    document.getElementById('projectModalImage').src = project.image || 'images/project-placeholder.svg';
    document.getElementById('projectModalDescription').textContent = project.description;
    document.getElementById('projectModalTech').textContent = project.technologies;
    document.getElementById('projectModalGithub').href = project.githubLink || '#';
    document.getElementById('projectModalLive').href = project.liveDemo || '#';
    projectModal.show();
  };

  const renderProjects = projects => {
    if (!projectGrid) return;
    projectGrid.innerHTML = projects.map(project => `
      <div class="col-md-6 col-lg-4">
        <article class="project-card p-4 rounded-4 shadow-sm bg-white" data-aos="fade-up">
          <img src="${project.image || 'images/project-placeholder.svg'}" alt="${project.title}" class="rounded-4 mb-3" />
          <span class="project-label mb-2 d-inline-block">Projects</span>
          <h5>${project.title}</h5>
          <p class="project-meta">${project.technologies}</p>
          <p class="text-muted">${project.description.slice(0, 120)}...</p>
          <div class="d-flex gap-2 flex-wrap mt-3">
            <button class="btn btn-outline-primary btn-sm" data-action="preview" data-id="${project.id}">Preview</button>
            ${project.liveDemo ? `<a class="btn btn-primary btn-sm" href="${project.liveDemo}" target="_blank">Live</a>` : ''}
          </div>
        </article>
      </div>
    `).join('');

    projectGrid.querySelectorAll('[data-action="preview"]').forEach(button => {
      button.addEventListener('click', () => {
        const projectId = Number(button.dataset.id);
        const selected = window.loadedProjects?.find(item => item.id === projectId);
        if (selected) openProjectModal(selected);
      });
    });
  };

  const loadProjects = async () => {
    try {
      const response = await fetch('/api/projects');
      const data = await response.json();
      const projects = data.projects || [];
      window.loadedProjects = projects;
      renderProjects(projects);
    } catch (error) {
      if (projectGrid) {
        projectGrid.innerHTML = '<div class="col-12 text-center text-danger">Unable to load projects.</div>';
      }
    }
  };

  const filterProjects = () => {
    if (!window.loadedProjects) return;
    const query = projectSearch?.value.toLowerCase() || '';
    const category = projectCategory?.value || 'all';
    const filtered = window.loadedProjects.filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(query) || project.description.toLowerCase().includes(query) || project.technologies.toLowerCase().includes(query);
      const matchesCategory = category === 'all' || project.technologies.toLowerCase().includes(category.toLowerCase());
      return matchesSearch && matchesCategory;
    });
    renderProjects(filtered);
  };

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem('portfolioTheme', next);
      updateTheme(next);
    });
  }

  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.style.display = window.scrollY > 400 ? 'block' : 'none';
    });
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  if (navLogoutButton) {
    navLogoutButton.addEventListener('click', logout);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }

  if (projectSearch) {
    projectSearch.addEventListener('input', filterProjects);
  }
  if (projectCategory) {
    projectCategory.addEventListener('change', filterProjects);
  }

  initTheme();
  typeEffect();
  setActiveAuthState();
  AOS.init({ duration: 900, once: true, disable: 'mobile' });
  loadProjects();

  const progressBars = document.querySelectorAll('.skill-progress .progress-bar');
  progressBars.forEach(bar => {
    const progress = bar.dataset.progress || '0';
    setTimeout(() => bar.style.width = `${progress}%`, 600);
  });
});
