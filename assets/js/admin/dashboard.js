document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Admin';
    document.getElementById('userRole').textContent = 'Administrator';
    const av = document.getElementById('userAvatar');
    if (av) av.textContent = (session.name || 'A').charAt(0).toUpperCase();
  }

  const users = DB.users;
  document.getElementById('statUsers').textContent = users.length;
  document.getElementById('statTeachers').textContent = users.filter(u => u.role === 'teacher').length;
  document.getElementById('statStudents').textContent = users.filter(u => u.role === 'student').length;
  document.getElementById('statSections').textContent = DB.sections.length;

  const logs = DB.activityLogs;
  const tbody = document.querySelector('#activityTable tbody');
  tbody.innerHTML = logs.length ? logs.slice(0, 5).map(l => `
    <tr><td>${l.timestamp}</td><td>${l.userId}</td><td>${l.action}</td><td>${l.details}</td></tr>
  `).join('') : '<tr><td colspan="4">No recent activity</td></tr>';

  const grades = DB.grades;
  const atRisk = grades.filter(g => g.finalGrade < 75);
  const usersList = DB.users;
  const tbody2 = document.querySelector('#atRiskTable tbody');
  if (atRisk.length) {
    tbody2.innerHTML = atRisk.slice(0, 3).map(g => {
      const u = usersList.find(x => x.id === g.studentId);
      return `<tr><td>${u ? u.name : g.studentId}</td><td>${u ? (u.gradeLevel || '-') : '-'}</td><td>${u ? (u.section || '-') : '-'}</td><td><span class="badge badge-danger">${g.finalGrade}%</span></td></tr>`;
    }).join('');
  } else {
    tbody2.innerHTML = '<tr><td colspan="4">No at-risk students</td></tr>';
  }

  if (typeof renderBarChart === 'function') {
    renderBarChart('systemActivityChart', ['Login', 'Lessons', 'Assignments', 'Quizzes', 'Grades'], [12, 8, 15, 6, 22], 'Actions');
  }
});
