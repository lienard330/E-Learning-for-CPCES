document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Teacher';
    document.getElementById('userAvatar').textContent = (session.name || 'T').charAt(0).toUpperCase();
  }
  document.getElementById('attDate').value = new Date().toISOString().slice(0, 10);
  const assignments = DB.teacherAssignments.filter(a => a.teacherId === session?.userId);
  const sectionIds = assignments.map(a => a.sectionId);
  document.getElementById('attSection').innerHTML = DB.sections.filter(s => sectionIds.includes(s.id)).map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  loadAttendance();
});

function loadAttendance() {
  const sectionId = document.getElementById('attSection').value;
  const date = document.getElementById('attDate').value;
  if (!sectionId) return;
  const sec = DB.sections.find(s => s.id === sectionId);
  const students = DB.users.filter(u => u.role === 'student' && u.section === sec?.name);
  const existing = DB.attendance.find(a => a.date === date && a.sectionId === sectionId);
  const records = existing?.records || [];
  const tbody = document.querySelector('#attendanceTable tbody');
  tbody.innerHTML = students.map(u => {
    const rec = records.find(r => r.studentId === u.id);
    const status = rec?.status || 'present';
    return `<tr data-student-id="${u.id}">
      <td>${u.id}</td><td>${u.name}</td>
      <td><div class="table-actions"><button class="btn ${status==='present'?'btn-primary':''}" onclick="setStatus(this,'${u.id}','present')">Present</button><button class="btn ${status==='absent'?'btn-primary':''}" onclick="setStatus(this,'${u.id}','absent')">Absent</button><button class="btn ${status==='late'?'btn-primary':''}" onclick="setStatus(this,'${u.id}','late')">Late</button></div></td>
      <td><input type="text" placeholder="Remarks" value="${rec?.remarks||''}" style="width:100%;padding:6px;"></td>
    </tr>`;
  }).join('');
}

function setStatus(btn, studentId, status) {
  btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('btn-primary'));
  btn.classList.add('btn-primary');
  btn.closest('tr').dataset.status = status;
  btn.closest('tr').dataset.studentId = studentId;
}

function saveAttendance() {
  const sectionId = document.getElementById('attSection').value;
  const date = document.getElementById('attDate').value;
  const rows = document.querySelectorAll('#attendanceTable tbody tr');
  const records = [];
  rows.forEach(r => {
    const statusBtn = r.querySelector('.table-actions .btn-primary');
    const status = statusBtn ? (statusBtn.textContent.trim().toLowerCase()) : 'present';
    const studentId = r.dataset?.studentId;
    const remarks = (r.querySelector('input')?.value || '').trim();
    if (studentId) records.push({ studentId, status, remarks });
  });
  const attendance = DB.attendance;
  const idx = attendance.findIndex(a => a.date === date && a.sectionId === sectionId);
  const entry = { date, sectionId, records };
  if (idx >= 0) attendance[idx] = entry;
  else attendance.push(entry);
  DB.attendance = attendance;
  showToast('Attendance saved', 'success');
}

function showSummaryModal() {
  const students = DB.users.filter(u => u.role === 'student');
  document.getElementById('summaryBody').innerHTML = students.slice(0, 5).map(u => `<tr><td>${u.name}</td><td>18</td><td>1</td><td>1</td></tr>`).join('');
  openModal('summaryModal');
}
