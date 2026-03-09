document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Admin';
    const av = document.getElementById('userAvatar');
    if (av) av.textContent = (session.name || 'A').charAt(0).toUpperCase();
  }
  renderUsers();
});

function renderUsers() {
  let users = DB.users;
  const role = document.getElementById('filterRole').value;
  const status = document.getElementById('filterStatus').value;
  const search = (document.getElementById('searchUser').value || '').toLowerCase();
  if (role) users = users.filter(u => u.role === role);
  if (status) users = users.filter(u => u.status === status);
  if (search) users = users.filter(u => (u.name + u.email + u.username).toLowerCase().includes(search));

  const tbody = document.querySelector('#usersTable tbody');
  tbody.innerHTML = users.length ? users.map(u => `
    <tr>
      <td>${u.id}</td>
      <td>${u.name}</td>
      <td>${u.username}</td>
      <td>${u.email}</td>
      <td><span class="badge badge-info">${u.role}</span></td>
      <td><span class="badge badge-${u.status === 'active' ? 'success' : 'warning'}">${u.status}</span></td>
      <td class="table-actions">
        <button onclick="editUser('${u.id}')" title="Edit"><i class="fas fa-edit"></i></button>
        <button class="btn-delete" onclick="toggleUserStatus('${u.id}')" title="Deactivate">${u.status === 'active' ? '<i class="fas fa-user-slash"></i>' : '<i class="fas fa-user-check"></i>'}</button>
      </td>
    </tr>
  `).join('') : '<tr><td colspan="7">No users found</td></tr>';
}

function filterUsers() {
  renderUsers();
}

function editUser(id) {
  const u = DB.users.find(x => x.id === id);
  if (!u) return;
  document.getElementById('editUserId').value = u.id;
  document.getElementById('editUserName').value = u.name;
  document.getElementById('editUserEmail').value = u.email;
  document.getElementById('editUserUsername').value = u.username;
  document.getElementById('editUserRole').value = u.role;
  document.getElementById('editUserStatus').value = u.status || 'active';
  openModal('editUserModal');
}

function saveEditUser() {
  const id = document.getElementById('editUserId').value;
  const users = DB.users;
  const idx = users.findIndex(u => u.id === id);
  if (idx < 0) return;
  users[idx].name = document.getElementById('editUserName').value;
  users[idx].email = document.getElementById('editUserEmail').value;
  users[idx].username = document.getElementById('editUserUsername').value;
  users[idx].role = document.getElementById('editUserRole').value;
  users[idx].status = document.getElementById('editUserStatus').value;
  DB.users = users;
  closeModal('editUserModal');
  renderUsers();
  showToast('User updated successfully', 'success');
}

function toggleUserStatus(id) {
  const users = DB.users;
  const u = users.find(x => x.id === id);
  if (!u) return;
  u.status = u.status === 'active' ? 'inactive' : 'active';
  DB.users = users;
  renderUsers();
  showToast('Status updated', 'success');
}

function saveNewUser() {
  const name = document.getElementById('newUserName').value;
  const email = document.getElementById('newUserEmail').value;
  const username = document.getElementById('newUserUsername').value;
  const role = 'teacher'; // Admin can only add teachers; students are added by teachers
  const password = document.getElementById('newUserPassword').value;
  const status = document.getElementById('newUserStatus').value;
  if (!name || !email || !username || !password) {
    showToast('Please fill required fields', 'error');
    return;
  }
  const users = DB.users;
  const maxId = users.reduce((m, u) => Math.max(m, parseInt((u.id || 'U0').replace(/\D/g, ''))), 0);
  const newId = 'U' + String(maxId + 1).padStart(3, '0');
  users.push({ id: newId, name, email, username, role, password, status: status || 'active' });
  DB.users = users;
  closeModal('addUserModal');
  document.getElementById('newUserName').value = '';
  document.getElementById('newUserEmail').value = '';
  document.getElementById('newUserUsername').value = '';
  document.getElementById('newUserPassword').value = '';
  renderUsers();
  showToast('Teacher added successfully', 'success');
}
