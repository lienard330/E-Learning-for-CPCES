# Calbayog Pilot Central Elementary School
## Self-Study E-Learning and Academic Monitoring System

A complete interactive prototype (HTML/CSS/JS) for the E-Learning and Academic Monitoring System. Uses vanilla HTML, CSS, and JavaScript with no backend—all data is hardcoded or stored in localStorage.

---

## How to Run the Project

1. Open the project folder in your file manager.
2. Open `login.html` in a web browser (Chrome, Firefox, Edge, etc.).
   - You can double-click `login.html`, or
   - Right-click → Open with → Your browser
3. For best results, use a local server (e.g., Live Server in VS Code, or `npx serve .`) to avoid CORS issues with localStorage in some environments.

### Using a Simple Local Server
```bash
# From the E-Learning folder:
npx serve .
# Or with Python:
python -m http.server 8000
# Then open http://localhost:8000/login.html
```

---

## Default Login Credentials

| Role    | Email               | Password   |
|---------|---------------------|------------|
| Admin   | admin@school.com    | admin123   |
| Teacher | teacher@school.com  | teacher123 |
| Student | student@school.com  | student123 |

---

## Folder Structure

```
E-Learning/
├── index.html              # Redirects to login
├── login.html              # Login page
├── assets/
│   ├── css/                # Stylesheets (global, login, admin, teacher, student)
│   ├── js/                 # JavaScript (auth, data, utils, charts + role-specific)
│   └── images/             # school-bg.jpg, logo.png, default-avatar.png
├── admin/                  # Admin portal pages
├── teacher/                # Teacher portal pages
├── student/                # Student portal pages
└── docs/                   # Documentation
```

---

## localStorage Schema Summary

Data is stored under keys prefixed with `cpcss_`:

- `cpcss_session` - Current user session
- `cpcss_users` - All users
- `cpcss_schoolYears`, `cpcss_sections`, `cpcss_subjects`
- `cpcss_lessons`, `cpcss_assignments`, `cpcss_submissions`
- `cpcss_quizzes`, `cpcss_questions`, `cpcss_quizResults`
- `cpcss_grades`, `cpcss_attendance`, `cpcss_announcements`
- `cpcss_activityLogs`, `cpcss_schoolSettings`
- `cpcss_lessonCompletions` - Student lesson completion tracking

See `docs/data_structure.md` for the full schema.

---

## Features

- **Admin Portal**: Dashboard, user management, school structure, oversight, reports, settings
- **Teacher Portal**: Classes, lessons, assignments, quizzes, gradebook, analytics, attendance, announcements
- **Student Portal**: Subjects, lessons, activities, quizzes, grades, progress, announcements

---

## Technologies

- Vanilla HTML, CSS, JavaScript
- Chart.js (CDN)
- Font Awesome (CDN)
- Google Fonts (Poppins)
