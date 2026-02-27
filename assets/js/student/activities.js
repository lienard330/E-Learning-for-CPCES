document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Student';
    document.getElementById('userAvatar').textContent = (session.name || 'S').charAt(0).toUpperCase();
  }
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      ['pending','submitted','graded'].forEach(t => document.getElementById('tab' + t.charAt(0).toUpperCase() + t.slice(1)).style.display = btn.dataset.tab === t ? 'block' : 'none');
      btn.classList.add('active');
      if (btn.dataset.tab === 'pending') renderPending();
      if (btn.dataset.tab === 'submitted') renderSubmitted();
      if (btn.dataset.tab === 'graded') renderGraded();
    });
  });
  renderPending();
});

function renderPending() {
  const session = DB.session;
  const sec = DB.sections.find(s => s.name === session?.section);
  const assignments = DB.assignments.filter(a => a.sectionId === sec?.id);
  const submissions = DB.submissions.filter(s => s.studentId === session?.userId);
  const submittedIds = submissions.map(s => s.assignmentId);
  const pending = assignments.filter(a => !submittedIds.includes(a.id));
  const subjects = DB.subjects;
  const now = new Date().toISOString().slice(0, 10);
  document.getElementById('pendingList').innerHTML = pending.length ? pending.map(a => {
    const late = a.deadline && now > a.deadline;
    return `<div class="card" style="margin-bottom:12px;">
      <h4>${a.title}</h4>
      <p>${subjects.find(s=>s.id===a.subjectId)?.name||'-'} • Due: ${formatDate(a.deadline)} ${late ? '<span class="badge badge-danger">Late</span>' : ''}</p>
      <button class="btn btn-primary" onclick="openSubmitModal('${a.id}')">Submit</button>
    </div>`;
  }).join('') : '<p>No pending assignments</p>';
}

function renderSubmitted() {
  const session = DB.session;
  const submissions = DB.submissions.filter(s => s.studentId === session?.userId && s.status === 'pending');
  const assignments = DB.assignments;
  document.getElementById('submittedList').innerHTML = submissions.length ? submissions.map(s => {
    const a = assignments.find(x => x.id === s.assignmentId);
    return `<div class="card" style="margin-bottom:12px;"><h4>${a?.title||'-'}</h4><p>Submitted: ${formatDate(s.submittedDate)} • ${s.fileName||'Text'}</p><span class="badge badge-warning">Pending Review</span></div>`;
  }).join('') : '<p>No submitted assignments</p>';
}

function renderGraded() {
  const session = DB.session;
  const submissions = DB.submissions.filter(s => s.studentId === session?.userId && s.status === 'graded');
  const assignments = DB.assignments;
  document.getElementById('gradedList').innerHTML = submissions.length ? submissions.map(s => {
    const a = assignments.find(x => x.id === s.assignmentId);
    return `<div class="card" style="margin-bottom:12px;"><h4>${a?.title||'-'}</h4><p>Score: ${s.score}/${a?.maxScore||100}</p><p>Feedback: ${s.feedback||'-'}</p><span class="badge badge-success">Graded</span></div>`;
  }).join('') : '<p>No graded assignments</p>';
}

function openSubmitModal(assignId) {
  const a = DB.assignments.find(x => x.id === assignId);
  document.getElementById('submitAssignId').value = assignId;
  document.getElementById('submitInstructions').textContent = a?.instructions || '';
  document.getElementById('submitFile').value = '';
  document.getElementById('submitText').value = '';
  openModal('submitModal');
}

function submitAssignment() {
  const assignId = document.getElementById('submitAssignId').value;
  const file = document.getElementById('submitFile').files[0];
  const text = document.getElementById('submitText').value;
  const submissions = DB.submissions;
  const id = 'SUB' + String(submissions.length + 10).padStart(3, '0');
  submissions.push({ id, assignmentId: assignId, studentId: DB.session?.userId, submittedDate: new Date().toISOString().slice(0, 10), fileName: file?.name || '', textAnswer: text, score: null, feedback: '', status: 'pending' });
  DB.submissions = submissions;
  closeModal('submitModal');
  renderPending();
  renderSubmitted();
  showToast('Assignment submitted', 'success');
}
