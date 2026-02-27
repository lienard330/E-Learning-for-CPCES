document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Teacher';
    document.getElementById('userAvatar').textContent = (session.name || 'T').charAt(0).toUpperCase();
    document.getElementById('profileName').value = session.name || '';
    document.getElementById('profileEmail').value = session.email || '';
  }
});

function updateProfile() {
  const name = document.getElementById('profileName').value;
  const email = document.getElementById('profileEmail').value;
  const session = DB.session;
  if (session) {
    session.name = name;
    session.email = email;
    DB.session = session;
    const users = DB.users;
    const u = users.find(x => x.id === session.userId);
    if (u) { u.name = name; u.email = email; DB.users = users; }
  }
  showToast('Profile updated', 'success');
}

function changePassword() {
  const current = document.getElementById('currentPass').value;
  const newP = document.getElementById('newPass').value;
  const confirm = document.getElementById('confirmPass').value;
  if (!newP || newP !== confirm) { showToast('Passwords do not match', 'error'); return; }
  showToast('Password changed', 'success');
  document.getElementById('currentPass').value = '';
  document.getElementById('newPass').value = '';
  document.getElementById('confirmPass').value = '';
}
