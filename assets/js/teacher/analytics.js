document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Teacher';
    document.getElementById('userAvatar').textContent = (session.name || 'T').charAt(0).toUpperCase();
  }
  document.getElementById('filterSubject').innerHTML = '<option value="">All Subjects</option>' + DB.subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  document.getElementById('filterSection').innerHTML = '<option value="">All Sections</option>' + DB.sections.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  renderAnalytics();
});

function renderAnalytics() {
  const grades = DB.grades;
  const users = DB.users;
  const subjects = DB.subjects;
  const byStudent = {};
  grades.forEach(g => {
    if (!byStudent[g.studentId]) byStudent[g.studentId] = [];
    byStudent[g.studentId].push(g.finalGrade);
  });
  const avgs = Object.entries(byStudent).map(([id, vals]) => ({ id, avg: vals.reduce((a,b)=>a+b,0)/vals.length }));
  avgs.sort((a,b) => b.avg - a.avg);
  const high = avgs.slice(0, 5);
  const low = avgs.slice(-5).reverse();
  document.querySelector('#highTable tbody').innerHTML = high.map(x => {
    const u = users.find(us => us.id === x.id);
    return `<tr><td>${u?.name||x.id}</td><td>${x.avg.toFixed(1)}%</td></tr>`;
  }).join('') || '<tr><td colspan="2">No data</td></tr>';
  document.querySelector('#lowTable tbody').innerHTML = low.map(x => {
    const u = users.find(us => us.id === x.id);
    return `<tr><td>${u?.name||x.id}</td><td>${x.avg.toFixed(1)}%</td></tr>`;
  }).join('') || '<tr><td colspan="2">No data</td></tr>';
  const atRisk = avgs.filter(x => x.avg < 75);
  document.querySelector('#atRiskTable tbody').innerHTML = atRisk.map(x => {
    const u = users.find(us => us.id === x.id);
    const risk = x.avg < 70 ? 'High' : x.avg < 75 ? 'Medium' : 'Low';
    return `<tr><td>${u?.name||x.id}</td><td>${u?.section||'-'}</td><td>${x.avg.toFixed(1)}%</td><td><span class="badge badge-${risk==='High'?'danger':'warning'}">${risk}</span></td></tr>`;
  }).join('') || '<tr><td colspan="4">No at-risk students</td></tr>';
  if (typeof renderBarChart === 'function') renderBarChart('activityChart', subjects.slice(0,5).map(s=>s.name), [85,78,92,88,80], 'Average');
  if (typeof renderDonutChart === 'function') renderDonutChart('completionChart', ['Completed','In Progress','Not Started'], [65,25,10]);
});
