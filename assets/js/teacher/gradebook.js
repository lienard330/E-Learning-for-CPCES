document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Teacher';
    document.getElementById('userAvatar').textContent = (session.name || 'T').charAt(0).toUpperCase();
  }
  document.getElementById('filterSubject').innerHTML = '<option value="">All Subjects</option>' + DB.subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  document.getElementById('filterSection').innerHTML = '<option value="">All Sections</option>' + DB.sections.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  renderGradebook();
  ['searchStudent','filterSubject','filterSection','filterQuarter'].forEach(id => {
    document.getElementById(id).addEventListener('change', renderGradebook);
    document.getElementById(id).addEventListener('input', renderGradebook);
  });
});

function renderGradebook() {
  const grades = DB.grades;
  const users = DB.users;
  const subjects = DB.subjects;
  const subj = document.getElementById('filterSubject').value;
  const sec = document.getElementById('filterSection').value;
  const q = parseInt(document.getElementById('filterQuarter').value) || 1;
  const search = (document.getElementById('searchStudent').value || '').toLowerCase();
  let filtered = grades.filter(g => g.quarter === q);
  if (subj) filtered = filtered.filter(g => g.subjectId === subj);
  filtered = filtered.filter(g => {
    const u = users.find(x => x.id === g.studentId);
    if (sec && u) {
      const s = DB.sections.find(x => x.name === u.section);
      if (s?.id !== sec) return false;
    }
    if (search && u) return (u.name + u.id).toLowerCase().includes(search);
    return true;
  });
  const tbody = document.querySelector('#gradebookTable tbody');
  tbody.innerHTML = filtered.map(g => {
    const u = users.find(x => x.id === g.studentId);
    const subjName = subjects.find(s => s.id === g.subjectId)?.name || '-';
    return `<tr>
      <td>${u?.id||g.studentId}</td><td>${u?.name||'-'}</td><td>${subjName}</td>
      <td><span class="grade-cell">${g.finalGrade}%</span></td>
      <td><button class="btn btn-primary" onclick="showToast('Edit grade (demo)','info')">Edit</button></td>
    </tr>`;
  }).join('') || '<tr><td colspan="5">No grades found</td></tr>';
}
