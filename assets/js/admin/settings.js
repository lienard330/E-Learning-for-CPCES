document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Admin';
    document.getElementById('userAvatar').textContent = (session.name || 'A').charAt(0).toUpperCase();
  }
  const s = DB.schoolSettings;
  if (s) {
    document.getElementById('schoolName').value = s.schoolName || '';
    document.getElementById('schoolAddress').value = s.address || '';
    document.getElementById('schoolEmail').value = s.email || '';
    document.getElementById('schoolPhone').value = s.phone || '';
    document.getElementById('schoolYear').value = s.currentSchoolYear || '';
    document.getElementById('currentQuarter').value = s.currentQuarter || 1;
    document.getElementById('passwordPolicy').value = s.passwordPolicy || 'medium';
    document.getElementById('sessionTimeout').value = s.sessionTimeout || 30;
    document.getElementById('maxLoginAttempts').value = s.maxLoginAttempts || 3;
    document.getElementById('twoFactorAuth').checked = s.twoFactorAuth || false;
    const levels = s.gradeLevels || ['Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6'];
    document.getElementById('gradeCheckboxes').innerHTML = levels.map(g => `<label style="display:block;margin-bottom:4px;"><input type="checkbox" value="${g}" checked> ${g}</label>`).join('');
  }
});

function saveGeneral() {
  const s = DB.schoolSettings || {};
  s.schoolName = document.getElementById('schoolName').value;
  s.address = document.getElementById('schoolAddress').value;
  s.email = document.getElementById('schoolEmail').value;
  s.phone = document.getElementById('schoolPhone').value;
  DB.schoolSettings = s;
  showToast('General settings saved', 'success');
}

function saveAcademic() {
  const s = DB.schoolSettings || {};
  s.currentQuarter = parseInt(document.getElementById('currentQuarter').value) || 1;
  s.gradeLevels = Array.from(document.querySelectorAll('#gradeCheckboxes input:checked')).map(c => c.value);
  DB.schoolSettings = s;
  showToast('Academic settings saved', 'success');
}

function saveSecurity() {
  const s = DB.schoolSettings || {};
  s.passwordPolicy = document.getElementById('passwordPolicy').value;
  s.sessionTimeout = parseInt(document.getElementById('sessionTimeout').value) || 30;
  s.maxLoginAttempts = parseInt(document.getElementById('maxLoginAttempts').value) || 3;
  s.twoFactorAuth = document.getElementById('twoFactorAuth').checked;
  DB.schoolSettings = s;
  showToast('Security settings saved', 'success');
}

function createBackup() {
  const backup = { users: DB.users, sections: DB.sections, subjects: DB.subjects, schoolSettings: DB.schoolSettings };
  const blob = new Blob([JSON.stringify(backup)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'cpcss_backup_' + new Date().toISOString().slice(0,10) + '.json';
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('Backup created', 'success');
}

function restoreBackup() {
  const input = document.getElementById('restoreFile');
  if (!input.files.length) { showToast('Select a file first', 'error'); return; }
  const r = new FileReader();
  r.onload = function() {
    try {
      const data = JSON.parse(r.result);
      if (data.users) DB.users = data.users;
      if (data.sections) DB.sections = data.sections;
      if (data.subjects) DB.subjects = data.subjects;
      if (data.schoolSettings) DB.schoolSettings = data.schoolSettings;
      showToast('Restore completed. Reload page.', 'success');
      setTimeout(() => location.reload(), 1500);
    } catch (e) { showToast('Invalid backup file', 'error'); }
  };
  r.readAsText(input.files[0]);
}

function downloadLogs() {
  const logs = DB.activityLogs;
  const blob = new Blob([JSON.stringify(logs, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'cpcss_logs_' + new Date().toISOString().slice(0,10) + '.json';
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('Logs downloaded', 'success');
}
