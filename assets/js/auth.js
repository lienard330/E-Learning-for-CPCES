/**
 * auth.js - Login logic, session check, logout, role-based redirect
 * Calbayog Pilot Central Elementary School E-Learning System
 */

const CREDENTIALS = {
  'admin@school.com': { password: 'admin123', role: 'admin' },
  'teacher@school.com': { password: 'teacher123', role: 'teacher' },
  'student@school.com': { password: 'student123', role: 'student' }
};

const ROLE_PATHS = {
  admin: 'admin',
  teacher: 'teacher',
  student: 'student'
};

/** Check if current page is login (no session required) */
function isLoginPage() {
  const path = (window.location.pathname || '').toLowerCase();
  return /login(\.html)?$|\/$|index(\.html)?$/i.test(path) || path === '' || path === '/';
}

/** Get expected role for current page path */
function getExpectedRole() {
  const path = window.location.pathname.toLowerCase();
  if (path.includes('/admin/')) return 'admin';
  if (path.includes('/teacher/')) return 'teacher';
  if (path.includes('/student/')) return 'student';
  return null;
}

/** Validate session and redirect if invalid */
function checkSession() {
  if (isLoginPage()) {
    const session = typeof DB !== 'undefined' ? DB.session : null;
  if (session && session.role) {
    const rolePath = ROLE_PATHS[session.role];
    const path = window.location.pathname || '';
    const base = path.includes('/admin/') || path.includes('/teacher/') || path.includes('/student/') ? '../' : '';
    if (rolePath) window.location.href = base + rolePath + '/dashboard.html';
  }
    return;
  }
  let session = null;
  try {
    session = typeof DB !== 'undefined' ? DB.session : JSON.parse(localStorage.getItem('cpcss_session') || 'null');
  } catch (e) {
    session = null;
  }
  if (!session || !session.userId) {
    redirectToLogin();
    return;
  }
  const expectedRole = getExpectedRole();
  if (expectedRole && session.role !== expectedRole) {
    const base = (window.location.pathname.match(/^\/[^/]+/) || [''])[0] || '';
    const root = window.location.origin + (window.location.pathname.split('/').slice(0, -2).join('/') || '');
    const rolePath = ROLE_PATHS[session.role];
    window.location.href = (root ? root + '/' : './') + rolePath + '/dashboard.html';
    return;
  }
  return session;
}

/** Redirect to login */
function redirectToLogin() {
  const base = window.location.pathname;
  const parts = base.split('/');
  let rel = '../';
  for (let i = 0; i < parts.length - 2; i++) rel += '../';
  if (base.includes('/admin/') || base.includes('/teacher/') || base.includes('/student/')) {
    window.location.href = rel + 'login.html';
  } else {
    window.location.href = 'login.html';
  }
}

/** Perform login - accepts email, username, or LRN (12 digits) */
function doLogin(identifier, password) {
  if (!identifier || !password) return { success: false, message: 'Please enter email/LRN and password.' };
  const identifierTrim = identifier.trim();
  const identifierLower = identifierTrim.toLowerCase();
  const users = typeof DB !== 'undefined' ? DB.users : [];
  let user = users.find(u => u.email && u.email.toLowerCase() === identifierLower);
  if (!user && /^\d{12}$/.test(identifierTrim.replace(/\D/g, ''))) {
    const lrn = identifierTrim.replace(/\D/g, '').slice(0, 12);
    user = users.find(u => u.role === 'student' && (u.lrn === lrn || u.username === lrn));
  }
  if (!user) user = users.find(u => u.username && u.username.toLowerCase() === identifierLower);
  let role, valid = false;
  const cred = CREDENTIALS[identifierLower];
  if (cred && cred.password === password) {
    valid = true;
    role = cred.role;
  } else if (user && user.password === password) {
    valid = true;
    role = user.role;
  }
  if (!valid) return { success: false, message: 'Invalid email/LRN or password.' };
  const sessionUser = user || { id: 'U001', name: 'Admin', email: identifierTrim, role: role, gradeLevel: null, section: null };
  if (role === 'admin' && !sessionUser.name) sessionUser.name = 'Admin User';
  if (role === 'teacher' && !sessionUser.name) sessionUser.name = 'Juan Dela Cruz';
  if (role === 'student' && !sessionUser.name) sessionUser.name = 'Miguel Garcia';
  const session = {
    userId: sessionUser.id,
    name: sessionUser.name,
    role: role,
    email: sessionUser.email,
    gradeLevel: sessionUser.gradeLevel || null,
    section: sessionUser.section || null
  };
  if (typeof DB !== 'undefined') DB.session = session;
  else localStorage.setItem('cpcss_session', JSON.stringify(session));
  const rolePath = ROLE_PATHS[role];
  const path = window.location.pathname || window.location.href;
  const base = path.includes('/admin/') || path.includes('/teacher/') || path.includes('/student/') ? '../' : '';
  window.location.href = base + rolePath + '/dashboard.html';
  return { success: true };
}

/** Logout - clear session and redirect */
function doLogout() {
  if (typeof DB !== 'undefined') DB.session = null;
  localStorage.removeItem('cpcss_session');
  const path = window.location.pathname || '';
  let rel = '../';
  if (path.includes('/admin/') || path.includes('/teacher/') || path.includes('/student/')) {
    const depth = (path.match(/\//g) || []).length - 1;
    rel = '';
    for (let i = 0; i < depth; i++) rel += '../';
  }
  window.location.href = rel + 'login.html';
}
