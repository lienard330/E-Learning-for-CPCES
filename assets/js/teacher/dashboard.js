document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Teacher';
    document.getElementById('userAvatar').textContent = (session.name || 'T').charAt(0).toUpperCase();
  }
  const session = DB.session;
  const assignments = DB.teacherAssignments.filter(a => a.teacherId === session?.userId);
  const sectionIds = [...new Set(assignments.map(a => a.sectionId))];
  const students = DB.users.filter(u => u.role === 'student' && (u.section && sectionIds.includes ? true : assignments.some(a => a.sectionId === (DB.sections.find(s => s.name === u.section)?.id))));
  const sections = DB.sections.filter(s => sectionIds.includes(s.id));
  const studentCount = DB.users.filter(u => u.role === 'student').filter(u => {
    const sec = DB.sections.find(s => s.name === u.section);
    return sec && sectionIds.includes(sec.id);
  }).length;

  document.getElementById('statStudents').textContent = studentCount || 4;
  const subjectIds = new Set();
  assignments.forEach(a => (a.subjectIds || []).forEach(sid => subjectIds.add(sid)));
  document.getElementById('statSubjects').textContent = subjectIds.size || 2;
  document.getElementById('statGrade').textContent = session?.gradeLevel || assignments[0]?.gradeLevel || 'Grade 1';
  const pending = DB.submissions.filter(s => s.status === 'pending').length;
  document.getElementById('statPending').textContent = pending || 1;

  const grades = DB.grades;
  const atRisk = grades.filter(g => g.finalGrade < 75);
  const users = DB.users;
  document.getElementById('atRiskCount').textContent = atRisk.length;
  const tbody = document.querySelector('#atRiskTable tbody');
  tbody.innerHTML = atRisk.slice(0, 3).map(g => {
    const u = users.find(x => x.id === g.studentId);
    const risk = g.finalGrade < 70 ? 'High' : 'Medium';
    return `<tr><td>${u?.name || '-'}</td><td>${u?.section || '-'}</td><td><span class="badge badge-danger">${g.finalGrade}%</span></td><td><span class="badge badge-${risk === 'High' ? 'danger' : 'warning'}">${risk}</span></td></tr>`;
  }).join('') || '<tr><td colspan="4">No at-risk students</td></tr>';

  const logs = DB.activityLogs;
  document.querySelector('#activityTable tbody').innerHTML = logs.slice(0, 5).map(l => `<tr><td>${l.timestamp}</td><td>${l.userId}</td><td>${l.action}</td><td>${l.details}</td></tr>`).join('') || '<tr><td colspan="4">No recent activity</td></tr>';
});
