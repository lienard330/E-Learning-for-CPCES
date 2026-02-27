let currentLessonId = null;

document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Student';
    document.getElementById('userAvatar').textContent = (session.name || 'S').charAt(0).toUpperCase();
  }
  const params = new URLSearchParams(location.search);
  const subjectFilter = params.get('subject') || '';
  document.getElementById('filterSubject').innerHTML = '<option value="">All Subjects</option>' + DB.subjects.map(s => `<option value="${s.id}" ${s.id===subjectFilter?'selected':''}>${s.name}</option>`).join('');
  for (let i = 1; i <= 10; i++) {
    document.getElementById('filterWeek').innerHTML += `<option value="${i}">Week ${i}</option>`;
  }
  renderLessons();
  ['filterSubject','filterQuarter','filterWeek'].forEach(id => document.getElementById(id).addEventListener('change', renderLessons));
});

function renderLessons() {
  const session = DB.session;
  const gradeLevel = session?.gradeLevel || 'Grade 1';
  let lessons = DB.lessons.filter(l => DB.subjects.find(s => s.id === l.subjectId)?.gradeLevel === gradeLevel);
  const subj = document.getElementById('filterSubject').value;
  const q = document.getElementById('filterQuarter').value;
  const w = document.getElementById('filterWeek').value;
  if (subj) lessons = lessons.filter(l => l.subjectId === subj);
  if (q) lessons = lessons.filter(l => l.quarter == q);
  if (w) lessons = lessons.filter(l => l.week == w);
  const subjects = DB.subjects;
  const completions = getCompletions();
  document.getElementById('lessonCards').innerHTML = lessons.map(l => {
    const subjName = subjects.find(s => s.id === l.subjectId)?.name || '-';
    const done = completions.includes(l.id);
    const status = done ? 'Completed' : (l.completedBy && l.completedBy.includes(session?.userId)) ? 'In Progress' : 'Not Started';
    const badge = done ? 'badge-success' : 'badge-warning';
    return `<div class="card" style="cursor:pointer;" onclick="openLesson('${l.id}')">
      <h4>${l.title}</h4>
      <p style="color:#666;font-size:0.9rem;">${subjName} • Week ${l.week}</p>
      <span class="badge badge-info">${l.format}</span> <span class="badge ${badge}">${status}</span>
    </div>`;
  }).join('') || '<p>No lessons</p>';
}

function getCompletions() {
  const completions = DB.lessonCompletions || [];
  const session = DB.session;
  return completions.filter(c => c.studentId === session?.userId).map(c => c.lessonId);
}

function openLesson(id) {
  currentLessonId = id;
  const lesson = DB.lessons.find(l => l.id === id);
  const subjects = DB.subjects;
  if (!lesson) return;
  document.getElementById('viewerTitle').textContent = lesson.title;
  let content = '';
  if (lesson.format === 'Text') content = `<div style="white-space:pre-wrap;max-height:400px;overflow-y:auto;">${lesson.content || 'No content'}</div>`;
  else if (lesson.format === 'Video') content = `<iframe width="100%" height="315" src="${lesson.content || 'https://www.youtube.com/embed/dQw4w9WgXcQ'}" frameborder="0" allowfullscreen></iframe>`;
  else if (lesson.format === 'PDF') content = `<iframe width="100%" height="400" src="${lesson.content || '#'}"></iframe>`;
  else content = `<img src="${lesson.content || ''}" alt="Lesson" style="max-width:100%;">`;
  document.getElementById('viewerContent').innerHTML = content;
  const done = getCompletions().includes(id);
  document.getElementById('markDoneBtn').style.display = done ? 'none' : 'inline-block';
  document.getElementById('markDoneBtn').disabled = done;
  openModal('viewerModal');
}

function markLessonDone() {
  if (!currentLessonId) return;
  const completions = DB.lessonCompletions || [];
  const session = DB.session;
  if (!completions.find(c => c.lessonId === currentLessonId && c.studentId === session?.userId)) {
    completions.push({ lessonId: currentLessonId, studentId: session?.userId });
    DB.lessonCompletions = completions;
    const lesson = DB.lessons.find(l => l.id === currentLessonId);
    if (lesson && !lesson.completedBy?.includes(session?.userId)) {
      lesson.completedBy = lesson.completedBy || [];
      lesson.completedBy.push(session?.userId);
      DB.lessons = DB.lessons.map(l => l.id === currentLessonId ? lesson : l);
    }
  }
  showToast('Marked as done', 'success');
  closeModal('viewerModal');
  renderLessons();
}
