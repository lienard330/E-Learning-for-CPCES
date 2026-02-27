document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Admin';
    document.getElementById('userAvatar').textContent = (session.name || 'A').charAt(0).toUpperCase();
  }
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.style.display = 'none');
      btn.classList.add('active');
      const tab = btn.dataset.tab;
      const el = document.getElementById('tab' + tab.charAt(0).toUpperCase() + tab.slice(1));
      if (el) el.style.display = 'block';
      if (tab === 'schoolYears') renderSchoolYears();
      if (tab === 'gradeLevels') renderGradeLevels();
      if (tab === 'sections') renderSections();
      if (tab === 'subjects') renderSubjects();
      if (tab === 'assignments') renderAssignments();
    });
  });
  renderSchoolYears();
  renderGradeLevels();
});

function renderSchoolYears() {
  const years = DB.schoolYears;
  document.getElementById('schoolYearsBody').innerHTML = years.length ? years.map(sy => `
    <tr><td>${sy.year}</td><td><span class="badge badge-${sy.status === 'active' ? 'success' : 'info'}">${sy.status}</span></td><td>-</td></tr>
  `).join('') : '<tr><td colspan="3">No school years</td></tr>';
}

function renderGradeLevels() {
  const settings = DB.schoolSettings;
  const levels = settings.gradeLevels || ['Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6'];
  document.getElementById('gradeLevelsCheckboxes').innerHTML = levels.map(g => `
    <label style="display:block;margin-bottom:8px;"><input type="checkbox" value="${g}" checked> ${g}</label>
  `).join('');
}

function saveGradeLevels() {
  const checked = Array.from(document.querySelectorAll('#gradeLevelsCheckboxes input:checked')).map(c => c.value);
  const settings = DB.schoolSettings;
  settings.gradeLevels = checked.length ? checked : ['Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6'];
  DB.schoolSettings = settings;
  showToast('Grade levels saved', 'success');
}

function renderSections() {
  const sections = DB.sections;
  const users = DB.users;
  document.getElementById('sectionsBody').innerHTML = sections.length ? sections.map(s => {
    const adviser = users.find(u => u.id === s.adviserId);
    return `<tr><td>${s.name}</td><td>${s.gradeLevel}</td><td>${adviser ? adviser.name : '-'}</td><td>-</td></tr>`;
  }).join('') : '<tr><td colspan="4">No sections</td></tr>';
}

function renderSubjects() {
  const subjects = DB.subjects;
  document.getElementById('subjectsBody').innerHTML = subjects.length ? subjects.map(s => `
    <tr><td>${s.name}</td><td>${s.gradeLevel}</td><td>-</td></tr>
  `).join('') : '<tr><td colspan="3">No subjects</td></tr>';
}

function openAssignTeacherModal() {
  const teachers = DB.users.filter(u => u.role === 'teacher');
  const sections = DB.sections;
  const subjects = DB.subjects;
  const grades = DB.schoolSettings?.gradeLevels || ['Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6'];
  document.getElementById('assignTeacherId').innerHTML = teachers.map(t => `<option value="${t.id}">${t.name}</option>`).join('');
  document.getElementById('assignGrade').innerHTML = grades.map(g => `<option value="${g}">${g}</option>`).join('');
  document.getElementById('assignSection').innerHTML = sections.map(s => `<option value="${s.id}">${s.name} (${s.gradeLevel})</option>`).join('');
  document.getElementById('assignSubjectsCheckboxes').innerHTML = subjects.map(s => `<label style="display:block;margin-bottom:4px;"><input type="checkbox" name="assignSubj" value="${s.id}"> ${s.name}</label>`).join('');
  openModal('assignTeacherModal');
}

function saveAssignment() {
  const teacherId = document.getElementById('assignTeacherId').value;
  const gradeLevel = document.getElementById('assignGrade').value;
  const sectionId = document.getElementById('assignSection').value;
  const subjectIds = Array.from(document.querySelectorAll('input[name="assignSubj"]:checked')).map(c => c.value);
  if (!teacherId || !sectionId) { showToast('Select teacher and section', 'error'); return; }
  const assignments = DB.teacherAssignments;
  assignments.push({ teacherId, gradeLevel, sectionId, subjectIds });
  DB.teacherAssignments = assignments;
  closeModal('assignTeacherModal');
  renderAssignments();
  showToast('Assignment saved', 'success');
}

function renderAssignments() {
  const assignments = DB.teacherAssignments;
  const users = DB.users;
  const sections = DB.sections;
  const subjects = DB.subjects;
  document.getElementById('assignmentsBody').innerHTML = assignments.length ? assignments.map(a => {
    const teacher = users.find(u => u.id === a.teacherId);
    const section = sections.find(s => s.id === a.sectionId);
    const subjNames = (a.subjectIds || []).map(sid => subjects.find(s => s.id === sid)?.name).filter(Boolean).join(', ');
    return `<tr><td>${teacher ? teacher.name : '-'}</td><td>${a.gradeLevel}</td><td>${section ? section.name : '-'}</td><td>${subjNames || '-'}</td></tr>`;
  }).join('') : '<tr><td colspan="4">No assignments</td></tr>';
}

function openAddSectionModal() {
  const grades = DB.schoolSettings?.gradeLevels || ['Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6'];
  const teachers = DB.users.filter(u => u.role === 'teacher');
  document.getElementById('newSectionGrade').innerHTML = grades.map(g => `<option value="${g}">${g}</option>`).join('');
  document.getElementById('newSectionAdviser').innerHTML = teachers.map(t => `<option value="${t.id}">${t.name}</option>`).join('');
  openModal('addSectionModal');
}

function saveNewSection() {
  const name = document.getElementById('newSectionName').value;
  const gradeLevel = document.getElementById('newSectionGrade').value;
  const adviserId = document.getElementById('newSectionAdviser').value;
  if (!name || !gradeLevel) { showToast('Fill required fields', 'error'); return; }
  const sections = DB.sections;
  const id = 'SEC' + String(sections.length + 1).padStart(3, '0');
  sections.push({ id, name, gradeLevel, adviserId });
  DB.sections = sections;
  closeModal('addSectionModal');
  document.getElementById('newSectionName').value = '';
  renderSections();
  showToast('Section added', 'success');
}

function openAddSubjectModal() {
  const grades = DB.schoolSettings?.gradeLevels || ['Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6'];
  document.getElementById('newSubjectGrade').innerHTML = grades.map(g => `<option value="${g}">${g}</option>`).join('');
  openModal('addSubjectModal');
}

function saveNewSubject() {
  const name = document.getElementById('newSubjectName').value;
  const gradeLevel = document.getElementById('newSubjectGrade').value;
  if (!name || !gradeLevel) { showToast('Fill required fields', 'error'); return; }
  const subjects = DB.subjects;
  const id = 'S' + (subjects.length + 1);
  subjects.push({ id, name, gradeLevel });
  DB.subjects = subjects;
  closeModal('addSubjectModal');
  document.getElementById('newSubjectName').value = '';
  renderSubjects();
  showToast('Subject added', 'success');
}

