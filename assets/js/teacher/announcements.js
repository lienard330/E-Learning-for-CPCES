document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Teacher';
    document.getElementById('userAvatar').textContent = (session.name || 'T').charAt(0).toUpperCase();
  }
  document.getElementById('annTarget').innerHTML = DB.sections.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  document.getElementById('wlpSubject').innerHTML = DB.subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  document.getElementById('annDate').value = new Date().toISOString().slice(0, 10);
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.getElementById('tabAnnouncements').style.display = btn.dataset.tab === 'announcements' ? 'block' : 'none';
      document.getElementById('tabWeekly').style.display = btn.dataset.tab === 'weekly' ? 'block' : 'none';
      btn.classList.add('active');
    });
  });
  const announcements = DB.announcements.filter(a => a.postedBy === session?.userId);
  document.querySelector('#announcementsTable tbody').innerHTML = announcements.map(a => `<tr><td>${a.title}</td><td>${a.type}</td><td>${formatDate(a.scheduleDate)}</td><td><span class="badge badge-success">Posted</span></td></tr>`).join('') || '<tr><td colspan="4">No announcements</td></tr>';
});

function saveAnnouncement() {
  const title = document.getElementById('annTitle').value;
  const type = document.getElementById('annType').value;
  const targetSection = document.getElementById('annTarget').value;
  const content = document.getElementById('annContent').value;
  const scheduleDate = document.getElementById('annDate').value;
  if (!title || !content) { showToast('Fill title and content', 'error'); return; }
  const announcements = DB.announcements;
  const id = 'ANN' + String(announcements.length + 10).padStart(3, '0');
  announcements.push({ id, title, type, targetSection, content, scheduleDate, postedBy: DB.session?.userId });
  DB.announcements = announcements;
  closeModal('postModal');
  document.getElementById('annTitle').value = '';
  document.getElementById('annContent').value = '';
  showToast('Announcement posted', 'success');
  location.reload();
}

function postWeeklyPlan() { showToast('Weekly plan posted', 'success'); }
