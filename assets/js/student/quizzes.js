let quizTimerInterval = null;
let quizStartTime = 0;
let currentQuiz = null;
let quizAnswers = {};

document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Student';
    document.getElementById('userAvatar').textContent = (session.name || 'S').charAt(0).toUpperCase();
  }
  const sec = DB.sections.find(s => s.name === session?.section);
  const quizzes = DB.quizzes.filter(q => q.sectionId === sec?.id);
  const subjects = DB.subjects;
  const results = DB.quizResults.filter(r => r.studentId === session?.userId);
  document.querySelector('#quizzesTable tbody').innerHTML = quizzes.map(q => {
    const taken = results.filter(r => r.quizId === q.id).length;
    const attemptsLeft = Math.max(0, (q.attemptsAllowed || 2) - taken);
    const canTake = attemptsLeft > 0;
    return `<tr>
      <td>${q.title}</td><td>${subjects.find(s=>s.id===q.subjectId)?.name||'-'}</td><td>${q.timeLimit} min</td>
      <td><span class="badge badge-${canTake?'success':'info'}">${canTake?'Available':'Completed'}</span></td>
      <td>${attemptsLeft}</td>
      <td>${canTake ? `<button class="btn btn-primary" onclick="startQuiz('${q.id}')">Take Quiz</button>` : `<button class="btn" onclick="viewResults('${q.id}')">View Results</button>`}</td>
    </tr>`;
  }).join('') || '<tr><td colspan="6">No quizzes available</td></tr>';
});

function startQuiz(quizId) {
  currentQuiz = DB.quizzes.find(q => q.id === quizId);
  const questions = DB.questions.filter(q => q.quizId === quizId);
  quizAnswers = {};
  document.getElementById('quizModalTitle').textContent = currentQuiz?.title || '';
  document.getElementById('quizQuestions').innerHTML = questions.map((q, i) => {
    let opts = '';
    if (q.type === 'multiple_choice') opts = (q.options || []).map((o, j) => `<label style="display:block;margin:8px 0;"><input type="radio" name="q${q.id}" value="${o}"> ${o}</label>`).join('');
    else if (q.type === 'true_false') opts = (q.options || ['True','False']).map(o => `<label style="display:block;margin:8px 0;"><input type="radio" name="q${q.id}" value="${o}"> ${o}</label>`).join('');
    else opts = `<input type="text" id="q${q.id}" placeholder="Your answer">`;
    return `<div style="margin-bottom:20px;"><p><strong>${i+1}. ${q.questionText}</strong></p>${opts}</div>`;
  }).join('');
  quizStartTime = Date.now();
  const limit = (currentQuiz?.timeLimit || 15) * 60;
  if (quizTimerInterval) clearInterval(quizTimerInterval);
  quizTimerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - quizStartTime) / 1000);
    const left = limit - elapsed;
    if (left <= 0) { clearInterval(quizTimerInterval); submitQuiz(); return; }
    const m = Math.floor(left / 60);
    const s = left % 60;
    document.getElementById('quizTimer').textContent = String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
  }, 1000);
  document.getElementById('quizModal').style.display = 'flex';
  document.getElementById('quizModal').classList.add('active');
}

function closeQuizModal() {
  if (quizTimerInterval) clearInterval(quizTimerInterval);
  document.getElementById('quizModal').style.display = 'none';
  document.getElementById('quizModal').classList.remove('active');
}

function submitQuiz() {
  if (quizTimerInterval) clearInterval(quizTimerInterval);
  const questions = DB.questions.filter(q => q.quizId === currentQuiz?.id);
  let score = 0;
  questions.forEach(q => {
    let ans = '';
    if (q.type === 'identification') ans = document.getElementById('q' + q.id)?.value?.trim() || '';
    else ans = document.querySelector(`input[name="q${q.id}"]:checked`)?.value || '';
    if (String(ans).toLowerCase() === String(q.correctAnswer).toLowerCase()) score++;
  });
  const results = DB.quizResults;
  results.push({ id: 'QR' + (results.length + 1), quizId: currentQuiz?.id, studentId: DB.session?.userId, score, total: questions.length, dateTaken: new Date().toISOString().slice(0, 10), answers: [] });
  DB.quizResults = results;
  closeQuizModal();
  document.getElementById('resultScore').textContent = `${score}/${questions.length} (${questions.length ? Math.round((score/questions.length)*100) : 0}%)`;
  document.getElementById('resultRemarks').textContent = score >= questions.length * 0.75 ? 'Excellent!' : score >= questions.length * 0.5 ? 'Good effort.' : 'Keep practicing.';
  openModal('resultModal');
  location.reload();
}

function viewResults(quizId) {
  const r = DB.quizResults.filter(x => x.quizId === quizId && x.studentId === DB.session?.userId).pop();
  if (r) {
    document.getElementById('resultScore').textContent = `${r.score}/${r.total}`;
    document.getElementById('resultRemarks').textContent = 'Previous attempt.';
    openModal('resultModal');
  }
}
