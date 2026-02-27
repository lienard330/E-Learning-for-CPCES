document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Teacher';
    document.getElementById('userAvatar').textContent = (session.name || 'T').charAt(0).toUpperCase();
  }
  const subjects = DB.subjects;
  document.getElementById('filterSubject').innerHTML = '<option value="">All Subjects</option>' + subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  document.getElementById('lessonSubject').innerHTML = subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  for (let i = 1; i <= 10; i++) {
    document.getElementById('filterWeek').innerHTML += `<option value="${i}">Week ${i}</option>`;
    document.getElementById('lessonWeek').innerHTML += `<option value="${i}">${i}</option>`;
  }
  renderLessons();
});

function renderLessons() {
  const session = DB.session;
  let lessons = DB.lessons.filter(l => l.teacherId === session?.userId);
  const subj = document.getElementById('filterSubject').value;
  const q = document.getElementById('filterQuarter').value;
  const w = document.getElementById('filterWeek').value;
  if (subj) lessons = lessons.filter(l => l.subjectId === subj);
  if (q) lessons = lessons.filter(l => l.quarter == q);
  if (w) lessons = lessons.filter(l => l.week == w);
  const subjects = DB.subjects;
  const users = DB.users.filter(u => u.role === 'student');
  const tbody = document.querySelector('#lessonsTable tbody');
  tbody.innerHTML = lessons.map(l => {
    const subjName = subjects.find(s => s.id === l.subjectId)?.name || '-';
    const total = users.length || 5;
    const done = (l.completedBy || []).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return `<tr>
      <td>${l.title}</td><td>${subjName}</td><td>Q${l.quarter}</td><td>Week ${l.week}</td><td><span class="badge badge-info">${l.format}</span></td>
      <td><span class="badge badge-${l.status === 'published' ? 'success' : 'warning'}">${l.status}</span></td>
      <td>${pct}%</td>
      <td class="table-actions">
        <button onclick="viewCompletion('${l.id}')" title="View Stats"><i class="fas fa-chart-bar"></i></button>
        <button onclick="editLesson('${l.id}')" title="Edit"><i class="fas fa-edit"></i></button>
        <button class="btn-delete" onclick="deleteLesson('${l.id}')" title="Delete"><i class="fas fa-trash"></i></button>
      </td>
    </tr>`;
  }).join('') || '<tr><td colspan="8">No lessons</td></tr>';
}

function openCreateLessonModal() {
  document.getElementById('lessonTitle').value = '';
  document.getElementById('lessonContent').value = '';
  document.getElementById('lessonDate').value = new Date().toISOString().slice(0, 10);
  openModal('createLessonModal');
}

function saveLesson() {
  const title = document.getElementById('lessonTitle').value;
  const subjectId = document.getElementById('lessonSubject').value;
  const quarter = parseInt(document.getElementById('lessonQuarter').value) || 1;
  const week = parseInt(document.getElementById('lessonWeek').value) || 1;
  const format = document.getElementById('lessonFormat').value;
  const content = document.getElementById('lessonContent').value;
  const scheduleDate = document.getElementById('lessonDate').value;
  const status = document.getElementById('lessonStatus').checked ? 'published' : 'draft';
  if (!title || !subjectId) { showToast('Fill title and subject', 'error'); return; }
  const lessons = DB.lessons;
  const id = 'L' + String(lessons.length + 10).padStart(3, '0');
  lessons.push({ id, title, subjectId, teacherId: DB.session?.userId, quarter, week, format, content, scheduleDate, status, completedBy: [] });
  DB.lessons = lessons;
  closeModal('createLessonModal');
  renderLessons();
  showToast('Lesson created', 'success');
}

function viewCompletion(lessonId) {
  const lesson = DB.lessons.find(l => l.id === lessonId);
  const completed = lesson?.completedBy || [];
  const users = DB.users.filter(u => u.role === 'student');
  document.getElementById('completionBody').innerHTML = users.map(u => {
    const done = completed.includes(u.id);
    return `<tr><td>${u.name}</td><td><span class="badge badge-${done ? 'success' : 'warning'}">${done ? 'Completed' : 'Not Started'}</span></td></tr>`;
  }).join('');
  openModal('completionModal');
}

function editLesson(id) { showToast('Edit lesson (demo)', 'info'); }
function deleteLesson(id) { showToast('Delete (demo)', 'info'); }
