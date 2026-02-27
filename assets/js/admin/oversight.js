document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Admin';
    document.getElementById('userAvatar').textContent = (session.name || 'A').charAt(0).toUpperCase();
  }
  renderPerformance();
  renderAtRisk();
  renderParticipation();
});

function renderPerformance() {
  const users = DB.users;
  const grades = DB.grades;
  const gradeFilter = document.getElementById('filterGrade').value;
  const qFilter = parseInt(document.getElementById('filterQuarter').value) || 1;
  const students = users.filter(u => u.role === 'student');
  const byGrade = {};
  students.forEach(s => {
    const gl = s.gradeLevel || 'Grade 1';
    if (gradeFilter && gl !== gradeFilter) return;
    if (!byGrade[gl]) byGrade[gl] = { students: [], grades: [] };
    byGrade[gl].students.push(s);
    const gList = grades.filter(g => g.studentId === s.id && g.quarter === qFilter);
    gList.forEach(g => byGrade[gl].grades.push(g.finalGrade));
  });
  const rows = Object.entries(byGrade).map(([grade, d]) => {
    const avg = d.grades.length ? (d.grades.reduce((a,b)=>a+b,0) / d.grades.length).toFixed(1) : '-';
    const atRisk = d.grades.filter(x => x < 75).length;
    return `<tr><td>${grade}</td><td>${d.students.length}</td><td>${avg}%</td><td>75%</td><td><span class="badge badge-${atRisk ? 'danger' : 'success'}">${atRisk}</span></td></tr>`;
  });
  document.querySelector('#performanceTable tbody').innerHTML = rows.length ? rows.join('') : '<tr><td colspan="5">No data</td></tr>';
}

function renderAtRisk() {
  const grades = DB.grades;
  const users = DB.users;
  const atRisk = grades.filter(g => g.finalGrade < 75);
  const rows = atRisk.map(g => {
    const u = users.find(x => x.id === g.studentId);
    return `<tr><td>${u?.id || g.studentId}</td><td>${u?.name || '-'}</td><td>${u?.gradeLevel || '-'}</td><td>${u?.section || '-'}</td><td><span class="badge badge-danger">${g.finalGrade}%</span></td><td>Low grade in subject</td></tr>`;
  });
  document.querySelector('#atRiskTable tbody').innerHTML = rows.length ? rows.join('') : '<tr><td colspan="6">No at-risk students</td></tr>';
}

function renderParticipation() {
  const grades = ['Grade 1', 'Grade 2'];
  const participation = [85, 78];
  document.getElementById('participationBars').innerHTML = grades.map((g, i) => `
    <div style="margin-bottom:16px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>${g}</span><span>${participation[i]}%</span></div>
      <div style="height:12px;background:#eee;border-radius:6px;overflow:hidden;">
        <div style="height:100%;width:${participation[i]}%;background:#1a73e8;"></div>
      </div>
    </div>
  `).join('');
}
