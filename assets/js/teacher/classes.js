document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Teacher';
    document.getElementById('userAvatar').textContent = (session.name || 'T').charAt(0).toUpperCase();
  }
  const assignments = DB.teacherAssignments.filter(a => a.teacherId === session?.userId);
  const sectionIds = assignments.map(a => a.sectionId);
  const sections = DB.sections.filter(s => sectionIds.includes(s.id));
  renderSections();
});

function renderSections() {
  const session = DB.session;
  const assignments = DB.teacherAssignments.filter(a => a.teacherId === session?.userId);
  const sectionIds = assignments.map(a => a.sectionId);
  const sections = DB.sections.filter(s => sectionIds.includes(s.id));
  const students = DB.users.filter(u => u.role === 'student');
  const tbody = document.querySelector('#sectionsTable tbody');
  tbody.innerHTML = sections.map(s => {
    const count = students.filter(u => u.section === s.name).length;
    return `<tr><td>${s.name}</td><td>${s.gradeLevel}</td><td>${count}</td><td><button class="btn btn-primary" onclick="viewStudents('${s.id}')"><i class="fas fa-eye"></i> View Students</button></td></tr>`;
  }).join('') || '<tr><td colspan="4">No sections assigned</td></tr>';
}

function viewStudents(sectionId) {
  const sec = DB.sections.find(s => s.id === sectionId);
  const students = DB.users.filter(u => u.role === 'student' && u.section === sec?.name);
  document.getElementById('viewStudentsBody').innerHTML = students.map(u => `<tr><td>${u.lrn || u.id}</td><td>${u.name}</td><td><span class="badge badge-success">${u.status || 'active'}</span></td></tr>`).join('') || '<tr><td colspan="3">No students</td></tr>';
  openModal('viewStudentsModal');
}

function openEnrollModal() {
  const session = DB.session;
  const assignments = DB.teacherAssignments.filter(a => a.teacherId === session?.userId);
  const sectionIds = assignments.map(a => a.sectionId);
  const sections = DB.sections.filter(s => sectionIds.includes(s.id));
  document.getElementById('enrollStudentSection').innerHTML = sections.map(s => `<option value="${s.id}">${s.name} (${s.gradeLevel})</option>`).join('') || '<option value="">No sections</option>';
  document.getElementById('enrollStudentLRN').value = '';
  openModal('enrollStudentModal');
}

function saveEnrolledStudent() {
  const lrnRaw = document.getElementById('enrollStudentLRN').value.trim().replace(/\D/g, '');
  const sectionId = document.getElementById('enrollStudentSection').value;
  if (!lrnRaw || !sectionId) {
    showToast('Please enter LRN and select section', 'error');
    return;
  }
  if (lrnRaw.length !== 12) {
    showToast('LRN must be exactly 12 digits', 'error');
    return;
  }
  const sec = DB.sections.find(s => s.id === sectionId);
  if (!sec) {
    showToast('Invalid section', 'error');
    return;
  }
  const users = DB.users;
  const exists = users.some(u => u.role === 'student' && u.lrn === lrnRaw);
  if (exists) {
    showToast('Student with this LRN is already enrolled', 'error');
    return;
  }
  const maxId = users.reduce((m, u) => Math.max(m, parseInt((u.id || 'U0').replace(/\D/g, ''))), 0);
  const newId = 'U' + String(maxId + 1).padStart(3, '0');
  users.push({
    id: newId,
    lrn: lrnRaw,
    name: 'Student ' + lrnRaw,
    email: lrnRaw + '@lrn.school',
    username: lrnRaw,
    role: 'student',
    password: 'student123',
    status: 'active',
    gradeLevel: sec.gradeLevel,
    section: sec.name
  });
  DB.users = users;
  closeModal('enrollStudentModal');
  renderSections();
  showToast('Student enrolled successfully. Login: LRN, password: student123', 'success');
}

