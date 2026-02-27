document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Teacher';
    document.getElementById('userAvatar').textContent = (session.name || 'T').charAt(0).toUpperCase();
  }
  document.getElementById('filterSection').innerHTML = '<option value="">All Sections</option>' + DB.sections.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  document.getElementById('filterSubject').innerHTML = '<option value="">All Subjects</option>' + DB.subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
});

function generateReport() {
  const type = document.getElementById('reportType').value;
  document.getElementById('reportOutput').style.display = 'block';
  const head = document.getElementById('reportHead');
  const body = document.getElementById('reportBody');
  if (type === 'progress') {
    head.innerHTML = '<tr><th>Student</th><th>Subject</th><th>Grade</th><th>Remarks</th></tr>';
    body.innerHTML = DB.grades.slice(0, 5).map(g => {
      const u = DB.users.find(x => x.id === g.studentId);
      const s = DB.subjects.find(x => x.id === g.subjectId);
      return `<tr><td>${u?.name||'-'}</td><td>${s?.name||'-'}</td><td>${g.finalGrade}%</td><td>${g.remarks}</td></tr>`;
    }).join('');
  } else if (type === 'class') {
    head.innerHTML = '<tr><th>Section</th><th>Average</th><th>Pass Rate</th></tr>';
    body.innerHTML = '<tr><td>Section A</td><td>85%</td><td>92%</td></tr><tr><td>Section B</td><td>82%</td><td>88%</td></tr>';
  } else {
    head.innerHTML = '<tr><th>Student</th><th>Assignment</th><th>Status</th></tr>';
    body.innerHTML = '<tr><td>Jose Morales</td><td>Math Worksheet 2</td><td>Missing</td></tr>';
  }
  showToast('Report generated', 'success');
}
