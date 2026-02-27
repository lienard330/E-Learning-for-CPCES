document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  let session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Student';
    document.getElementById('userAvatar').textContent = (session.name || 'S').charAt(0).toUpperCase();
    document.getElementById('statGrade').textContent = session.gradeLevel || 'Grade 1';
    document.getElementById('statSection').textContent = session.section || 'Section A';
  }
  const grades = DB.grades.filter(g => g.studentId === session?.userId);
  const avg = grades.length ? (grades.reduce((a,g)=>a+g.finalGrade,0) / grades.length).toFixed(1) : '-';
  document.getElementById('statAvg').textContent = avg !== '-' ? avg + '%' : '-';

  const assignments = DB.assignments;
  const tasks = assignments.filter(a => {
    const d = new Date(a.deadline);
    const today = new Date();
    return d.toDateString() === today.toDateString();
  });
  document.getElementById('todaysTasks').innerHTML = tasks.length ? tasks.map(a => `<li>${a.title} - Due today</li>`).join('') : '<li>No tasks due today</li>';

  const subjects = DB.subjects;
  document.querySelector('#recentGradesTable tbody').innerHTML = grades.slice(0, 3).map(g => {
    const s = subjects.find(x => x.id === g.subjectId);
    return `<tr><td>${s?.name||'-'}</td><td>${g.finalGrade}%</td><td>${formatDate(new Date().toISOString().slice(0,10))}</td><td>${g.remarks||'-'}</td></tr>`;
  }).join('') || '<tr><td colspan="4">No grades yet</td></tr>';

  document.getElementById('progressBars').innerHTML = grades.slice(0, 5).map(g => {
    const s = subjects.find(x => x.id === g.subjectId);
    const pct = Math.min(100, g.finalGrade || 0);
    return `<div style="margin-bottom:12px;"><div style="display:flex;justify-content:space-between;"><span>${s?.name||'-'}</span><span>${pct}%</span></div><div style="height:8px;background:#eee;border-radius:4px;"><div style="height:100%;width:${pct}%;background:#1a73e8;border-radius:4px;"></div></div></div>`;
  }).join('') || '<p>No progress data</p>';

  const announcements = DB.announcements.slice(0, 2);
  document.getElementById('announcementsList').innerHTML = announcements.length ? announcements.map(a => `<div style="padding:12px;border:1px solid #eee;border-radius:8px;margin-bottom:8px;"><strong>${a.title}</strong><p style="margin:4px 0 0;font-size:0.9rem;">${a.content}</p></div>`).join('') : '<p>No announcements</p>';
});
