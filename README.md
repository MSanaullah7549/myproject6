# Portfolio Website

A complete, responsive personal portfolio website with a modern frontend and Node.js + Express backend connected to MySQL.

## Features

- Professional UI built with Bootstrap 5
- Responsive layout for mobile and desktop
- Dynamic contact form with backend submission
- Authentication system with registration, login, and sessions
- Admin dashboard to view contact messages and stats
- MySQL database integration

## Project Structure

```
portfolio-website/
├── public/
│   ├── index.html
│   ├── about.html
│   ├── services.html
│   ├── projects.html
│   ├── skills.html
│   ├── contact.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── css/
│   │   ├── style.css
│   │   ├── responsive.css
│   ├── js/
│   │   ├── main.js
│   │   ├── auth.js
│   │   ├── dashboard.js
│   ├── images/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── projectRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── contactController.js
│   │   ├── projectController.js
│   ├── server.js
│   └── .env
├── package.json
└── README.md
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create the MySQL database and tables:

```sql
CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

3. Update `.env` with your MySQL credentials.
4. Start the server:

```bash
npm run dev
```

5. Open `http://localhost:3000` in your browser.

## Notes

- The admin dashboard uses session authentication.
- You can extend the project routes and pages for live project content.
- Replace placeholder images in `public/images` with your own visuals.
