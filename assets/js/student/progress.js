document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Student';
    document.getElementById('userAvatar').textContent = (session.name || 'S').charAt(0).toUpperCase();
  }
  const grades = DB.grades.filter(g => g.studentId === session?.userId);
  const avg = grades.length ? grades.reduce((a,g)=>a+g.finalGrade,0) / grades.length : 100;
  if (avg < 75) document.getElementById('atRiskBanner').style.display = 'block';

  const gradeLevel = session?.gradeLevel || 'Grade 1';
  const subjects = DB.subjects.filter(s => s.gradeLevel === gradeLevel);
  const lessons = DB.lessons;
  const completions = DB.lessonCompletions || [];
  document.getElementById('lessonProgress').innerHTML = subjects.map(s => {
    const subjectLessons = lessons.filter(l => l.subjectId === s.id);
    const total = subjectLessons.length;
    const done = completions.filter(c => {
      const lesson = lessons.find(l => l.id === c.lessonId);
      return lesson && lesson.subjectId === s.id && c.studentId === session?.userId;
    }).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return `<div style="margin-bottom:12px;"><div style="display:flex;justify-content:space-between;"><span>${s.name}</span><span>${pct}%</span></div><div style="height:8px;background:#eee;border-radius:4px;"><div style="height:100%;width:${pct}%;background:#1a73e8;border-radius:4px;"></div></div></div>`;
  }).join('');

  const sec = DB.sections.find(s => s.name === session?.section);
  const assignments = DB.assignments.filter(a => a.sectionId === sec?.id);
  const submissions = DB.submissions.filter(s => s.studentId === session?.userId);
  const submittedIds = submissions.map(s => s.assignmentId);
  const missing = assignments.filter(a => !submittedIds.includes(a.id));
  document.getElementById('missingTasks').innerHTML = missing.length ? missing.map(a => `<li>${a.title}</li>`).join('') : '<li>No missing tasks</li>';

  if (typeof renderDonutChart === 'function') {
    const totalLessons = lessons.length;
    const doneLessons = completions.filter(c => c.studentId === session?.userId).length;
    renderDonutChart('completionChart', ['Completed', 'Remaining'], [doneLessons, Math.max(0, totalLessons - doneLessons)]);
  }
});
