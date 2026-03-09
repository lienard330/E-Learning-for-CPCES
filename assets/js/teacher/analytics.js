// Sample data for when DB has no or insufficient data (demo/sample view)
const SAMPLE_ANALYTICS = {
  highPerformers: [
    { name: 'Maria Clara Santiago', score: 94 },
    { name: 'Miguel Garcia', score: 91 },
    { name: 'Elena Fernandez', score: 88 },
    { name: 'Jose Rizal Morales', score: 85 },
    { name: 'Rico Santos', score: 82 }
  ],
  lowPerformers: [
    { name: 'Pedro Reyes', score: 58 },
    { name: 'Sofia Cruz', score: 62 },
    { name: 'Luis Mendoza', score: 65 },
    { name: 'Carmen Lopez', score: 68 },
    { name: 'Anton Dela Rosa', score: 71 }
  ],
  atRisk: [
    { name: 'Pedro Reyes', section: 'Section A', average: 58, riskLevel: 'High' },
    { name: 'Sofia Cruz', section: 'Section B', average: 62, riskLevel: 'High' },
    { name: 'Luis Mendoza', section: 'Section A', average: 65, riskLevel: 'High' },
    { name: 'Carmen Lopez', section: 'Section B', average: 68, riskLevel: 'Medium' },
    { name: 'Anton Dela Rosa', section: 'Section A', average: 71, riskLevel: 'Medium' }
  ],
  activityLabels: ['Math', 'English', 'Science', 'Filipino', 'MAPEH'],
  activityScores: [85, 78, 92, 88, 80],
  completionLabels: ['Completed', 'In Progress', 'Not Started'],
  completionData: [65, 25, 10]
};

document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Teacher';
    document.getElementById('userAvatar').textContent = (session.name || 'T').charAt(0).toUpperCase();
  }
  document.getElementById('filterSubject').innerHTML = '<option value="">All Subjects</option>' + (DB.subjects || []).map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  document.getElementById('filterSection').innerHTML = '<option value="">All Sections</option>' + (DB.sections || []).map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  renderAnalytics();
});

function renderAnalytics() {
  const grades = DB.grades || [];
  const users = DB.users || [];
  const subjects = DB.subjects || [];
  const byStudent = {};
  grades.forEach(g => {
    if (!byStudent[g.studentId]) byStudent[g.studentId] = [];
    byStudent[g.studentId].push(g.finalGrade);
  });
  const avgs = Object.entries(byStudent).map(([id, vals]) => ({ id, avg: vals.reduce((a,b)=>a+b,0)/vals.length }));
  avgs.sort((a,b) => b.avg - a.avg);
  const high = avgs.slice(0, 5);
  const low = avgs.slice(-5).reverse();
  const atRisk = avgs.filter(x => x.avg < 75);
  // Highest Performers: use real data or sample
  if (high.length > 0) {
    document.querySelector('#highTable tbody').innerHTML = high.map(x => {
      const u = users.find(us => us.id === x.id);
      return `<tr><td>${u?.name || x.id}</td><td>${x.avg.toFixed(1)}%</td></tr>`;
    }).join('');
  } else {
    document.querySelector('#highTable tbody').innerHTML = SAMPLE_ANALYTICS.highPerformers
      .map(r => `<tr><td>${r.name}</td><td>${r.score}%</td></tr>`).join('');
  }

  // Lowest Performers: use real data or sample
  if (low.length > 0) {
    document.querySelector('#lowTable tbody').innerHTML = low.map(x => {
      const u = users.find(us => us.id === x.id);
      return `<tr><td>${u?.name || x.id}</td><td>${x.avg.toFixed(1)}%</td></tr>`;
    }).join('');
  } else {
    document.querySelector('#lowTable tbody').innerHTML = SAMPLE_ANALYTICS.lowPerformers
      .map(r => `<tr><td>${r.name}</td><td>${r.score}%</td></tr>`).join('');
  }

  // At-Risk Learners: use real data or sample
  if (atRisk.length > 0) {
    document.querySelector('#atRiskTable tbody').innerHTML = atRisk.map(x => {
      const u = users.find(us => us.id === x.id);
      const risk = x.avg < 70 ? 'High' : 'Medium';
      return `<tr><td>${u?.name || x.id}</td><td>${u?.section || '-'}</td><td>${x.avg.toFixed(1)}%</td><td><span class="badge badge-${risk === 'High' ? 'danger' : 'warning'}">${risk}</span></td></tr>`;
    }).join('');
  } else {
    document.querySelector('#atRiskTable tbody').innerHTML = SAMPLE_ANALYTICS.atRisk
      .map(r => `<tr><td>${r.name}</td><td>${r.section}</td><td>${r.average}%</td><td><span class="badge badge-${r.riskLevel === 'High' ? 'danger' : 'warning'}">${r.riskLevel}</span></td></tr>`).join('');
  }

  // Average Score per Activity chart (always show sample when no subject data)
  const activityLabels = subjects.length >= 5 ? subjects.slice(0, 5).map(s => s.name) : SAMPLE_ANALYTICS.activityLabels;
  const activityScores = subjects.length >= 5 ? [85, 78, 92, 88, 80] : SAMPLE_ANALYTICS.activityScores;
  if (typeof renderBarChart === 'function') {
    renderBarChart('activityChart', activityLabels, activityScores, 'Average Score %');
  }

  // Lesson Completion Rate donut (sample)
  if (typeof renderDonutChart === 'function') {
    renderDonutChart('completionChart', SAMPLE_ANALYTICS.completionLabels, SAMPLE_ANALYTICS.completionData);
  }
}
