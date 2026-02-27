document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Student';
    document.getElementById('userAvatar').textContent = (session.name || 'S').charAt(0).toUpperCase();
  }
  const gradeLevel = session?.gradeLevel || 'Grade 1';
  const subjects = DB.subjects.filter(s => s.gradeLevel === gradeLevel);
  const grades = DB.grades.filter(g => g.studentId === session?.userId);
  const lessons = DB.lessons;
  const completions = DB.lessonCompletions || [];
  const teachers = DB.users.filter(u => u.role === 'teacher');
  document.getElementById('subjectCards').innerHTML = subjects.map(s => {
    const g = grades.find(x => x.subjectId === s.id);
    const lessonCount = lessons.filter(l => l.subjectId === s.id).length;
    const subjectLessons = lessons.filter(l => l.subjectId === s.id);
    const doneCount = completions.filter(c => {
      const lesson = lessons.find(l => l.id === c.lessonId);
      return lesson && lesson.subjectId === s.id && c.studentId === session?.userId;
    }).length;
    const pct = lessonCount ? Math.round((doneCount / lessonCount) * 100) : 0;
    const teacher = teachers[0]?.name || 'Teacher';
    return `<div class="card">
      <h3>${s.name}</h3>
      <p style="color:#666;margin-bottom:8px;">${teacher}</p>
      <div style="margin-bottom:12px;"><div style="display:flex;justify-content:space-between;"><span>Progress</span><span>${pct}%</span></div>
      <div style="height:8px;background:#eee;border-radius:4px;"><div style="height:100%;width:${pct}%;background:#1a73e8;border-radius:4px;"></div></div></div>
      <a href="./lessons.html?subject=${s.id}" class="btn btn-primary">View Lessons</a>
    </div>`;
  }).join('');
});
