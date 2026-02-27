document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Teacher';
    document.getElementById('userAvatar').textContent = (session.name || 'T').charAt(0).toUpperCase();
  }
  document.getElementById('quizSubject').innerHTML = DB.subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  document.getElementById('quizSection').innerHTML = DB.sections.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  const today = new Date().toISOString().slice(0, 10);
  document.getElementById('quizFrom').value = today;
  document.getElementById('quizTo').value = today;
  renderQuizzes();
});

function renderQuizzes() {
  const session = DB.session;
  const quizzes = DB.quizzes.filter(q => q.teacherId === session?.userId);
  const subjects = DB.subjects;
  const questions = DB.questions;
  const tbody = document.querySelector('#quizzesTable tbody');
  tbody.innerHTML = quizzes.map(q => {
    const qCount = questions.filter(x => x.quizId === q.id).length;
    return `<tr>
      <td>${q.title}</td><td>${subjects.find(s=>s.id===q.subjectId)?.name||'-'}</td><td>Quiz</td><td>${qCount}</td><td>${q.timeLimit} min</td><td><span class="badge badge-success">Active</span></td>
      <td><button class="btn btn-primary" onclick="viewAnalytics('${q.id}')">Analytics</button></td>
    </tr>`;
  }).join('') || '<tr><td colspan="7">No quizzes</td></tr>';
}

function saveQuiz() {
  const title = document.getElementById('quizTitle').value;
  const subjectId = document.getElementById('quizSubject').value;
  const sectionId = document.getElementById('quizSection').value;
  const timeLimit = parseInt(document.getElementById('quizTimeLimit').value) || 15;
  const availableFrom = document.getElementById('quizFrom').value;
  const availableTo = document.getElementById('quizTo').value;
  const attemptsAllowed = parseInt(document.getElementById('quizAttempts').value) || 2;
  if (!title || !subjectId || !sectionId) { showToast('Fill required fields', 'error'); return; }
  const quizzes = DB.quizzes;
  const id = 'Q' + String(quizzes.length + 10).padStart(3, '0');
  quizzes.push({ id, title, subjectId, sectionId, teacherId: DB.session?.userId, timeLimit, availableFrom, availableTo, attemptsAllowed, questions: [], results: [] });
  DB.quizzes = quizzes;
  closeModal('createQuizModal');
  renderQuizzes();
  showToast('Quiz created', 'success');
}

function viewAnalytics(quizId) {
  const results = DB.quizResults.filter(r => r.quizId === quizId);
  const scores = results.map(r => (r.score / r.total) * 100);
  document.getElementById('quizAvg').textContent = scores.length ? (scores.reduce((a,b)=>a+b,0)/scores.length).toFixed(1) + '%' : '-';
  document.getElementById('quizHigh').textContent = scores.length ? Math.max(...scores).toFixed(1) + '%' : '-';
  document.getElementById('quizLow').textContent = scores.length ? Math.min(...scores).toFixed(1) + '%' : '-';
  openModal('analyticsModal');
}
