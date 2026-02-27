document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Teacher';
    document.getElementById('userAvatar').textContent = (session.name || 'T').charAt(0).toUpperCase();
  }
  document.getElementById('assignSubject').innerHTML = DB.subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  document.getElementById('assignSection').innerHTML = DB.sections.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.getElementById('tabAssignments').style.display = btn.dataset.tab === 'assignments' ? 'block' : 'none';
      document.getElementById('tabSubmissions').style.display = btn.dataset.tab === 'submissions' ? 'block' : 'none';
      btn.classList.add('active');
      if (btn.dataset.tab === 'submissions') renderSubmissions();
    });
  });
  renderAssignments();
});

function renderAssignments() {
  const session = DB.session;
  const assignments = DB.assignments.filter(a => a.teacherId === session?.userId);
  const subjects = DB.subjects;
  const sections = DB.sections;
  const submissions = DB.submissions;
  const students = DB.users.filter(u => u.role === 'student');
  const tbody = document.querySelector('#assignmentsTable tbody');
  tbody.innerHTML = assignments.map(a => {
    const subCount = submissions.filter(s => s.assignmentId === a.id).length;
    const total = students.filter(u => {
      const sec = DB.sections.find(s => s.name === u.section);
      return sec && sec.id === a.sectionId;
    }).length || 5;
    return `<tr>
      <td>${a.title}</td><td>${subjects.find(s=>s.id===a.subjectId)?.name||'-'}</td><td>${sections.find(s=>s.id===a.sectionId)?.name||'-'}</td>
      <td>${formatDate(a.deadline)}</td><td>${subCount}/${total}</td><td><span class="badge badge-success">Active</span></td>
      <td>-</td>
    </tr>`;
  }).join('') || '<tr><td colspan="7">No assignments</td></tr>';
}

function renderSubmissions() {
  const submissions = DB.submissions;
  const users = DB.users;
  const assignments = DB.assignments;
  const tbody = document.querySelector('#submissionsTable tbody');
  tbody.innerHTML = submissions.map(s => {
    const u = users.find(x => x.id === s.studentId);
    const a = assignments.find(x => x.id === s.assignmentId);
    const late = s.submittedDate && a?.deadline && s.submittedDate > a.deadline;
    return `<tr>
      <td>${u?.name||'-'}</td><td>${a?.title||'-'}</td><td>${formatDate(s.submittedDate)}</td><td>${s.fileName||'-'}</td>
      <td>${s.score !== null ? s.score : '-'}</td><td>${s.feedback||'-'}</td>
      <td><span class="badge badge-${late?'warning':'success'}">${late?'Late':'On-time'}</span></td>
      <td><button class="btn btn-primary" onclick="openGradeModal('${s.id}')">Grade</button></td>
    </tr>`;
  }).join('') || '<tr><td colspan="8">No submissions</td></tr>';
}

function saveAssignment() {
  const title = document.getElementById('assignTitle').value;
  const instructions = document.getElementById('assignInstructions').value;
  const subjectId = document.getElementById('assignSubject').value;
  const sectionId = document.getElementById('assignSection').value;
  const deadline = document.getElementById('assignDeadline').value;
  const maxScore = parseInt(document.getElementById('assignMaxScore').value) || 100;
  const rubric = document.getElementById('assignRubric').value;
  const allowUpload = document.getElementById('assignAllowUpload').checked;
  if (!title || !subjectId || !sectionId || !deadline) { showToast('Fill required fields', 'error'); return; }
  const assignments = DB.assignments;
  const id = 'A' + String(assignments.length + 10).padStart(3, '0');
  assignments.push({ id, title, instructions, subjectId, sectionId, teacherId: DB.session?.userId, deadline, maxScore, rubric, allowUpload, submissions: [] });
  DB.assignments = assignments;
  closeModal('createAssignModal');
  renderAssignments();
  showToast('Assignment created', 'success');
}

function openGradeModal(subId) {
  document.getElementById('gradeSubId').value = subId;
  const s = DB.submissions.find(x => x.id === subId);
  document.getElementById('gradeScore').value = s?.score || '';
  document.getElementById('gradeFeedback').value = s?.feedback || '';
  openModal('gradeModal');
}

function saveGrade() {
  const subId = document.getElementById('gradeSubId').value;
  const score = document.getElementById('gradeScore').value;
  const feedback = document.getElementById('gradeFeedback').value;
  const submissions = DB.submissions;
  const idx = submissions.findIndex(s => s.id === subId);
  if (idx >= 0) {
    submissions[idx].score = score ? parseInt(score) : null;
    submissions[idx].feedback = feedback;
    submissions[idx].status = 'graded';
    DB.submissions = submissions;
  }
  closeModal('gradeModal');
  renderSubmissions();
  showToast('Grade saved', 'success');
}
