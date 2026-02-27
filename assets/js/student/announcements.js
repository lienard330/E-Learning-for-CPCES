document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Student';
    document.getElementById('userAvatar').textContent = (session.name || 'S').charAt(0).toUpperCase();
  }
  document.getElementById('concernSubject').innerHTML = DB.subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  const sec = DB.sections.find(s => s.name === session?.section);
  const classAnn = DB.announcements.filter(a => a.type === 'class' && (a.targetSection === sec?.id || a.targetSection === sec?.name));
  const schoolAnn = DB.announcements.filter(a => a.type === 'school' || !a.targetSection);
  const users = DB.users;
  const card = (a) => {
    const from = users.find(u => u.id === a.postedBy)?.name || 'Admin';
    return `<div style="padding:16px;border:1px solid #eee;border-radius:8px;margin-bottom:12px;"><strong>${a.title}</strong><p style="margin:8px 0 0;">${a.content}</p><p style="margin:8px 0 0;font-size:0.85rem;color:#666;">From: ${from} • ${formatDate(a.scheduleDate)}</p></div>`;
  };
  document.getElementById('classAnnouncements').innerHTML = classAnn.length ? classAnn.map(card).join('') : '<p>No class announcements</p>';
  document.getElementById('schoolAnnouncements').innerHTML = schoolAnn.length ? schoolAnn.map(card).join('') : '<p>No school announcements</p>';
});

function sendConcern() {
  const subjectId = document.getElementById('concernSubject').value;
  const message = document.getElementById('concernMessage').value;
  if (!message) { showToast('Enter a message', 'error'); return; }
  const concerns = DB.concerns;
  const id = 'C' + (concerns.length + 1);
  concerns.push({ id, studentId: DB.session?.userId, teacherId: DB.users.find(u => u.role === 'teacher')?.id, subject: subjectId, message, dateSent: new Date().toISOString().slice(0, 10) });
  DB.concerns = concerns;
  closeModal('concernModal');
  document.getElementById('concernMessage').value = '';
  showToast('Concern sent', 'success');
}
