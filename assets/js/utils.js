/**
 * utils.js - Shared utilities for the E-Learning System
 * toast(), modal(), formatDate(), printPage(), exportTableToCSV()
 */

function showToast(message, type) {
  type = type || 'info';
  const existing = document.getElementById('toast-container');
  if (existing) existing.remove();
  const container = document.createElement('div');
  container.id = 'toast-container';
  container.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:10000;display:flex;flex-direction:column;gap:8px;';
  const toast = document.createElement('div');
  toast.className = 'toast toast-' + type;
  toast.textContent = message;
  const colors = { success: '#1a9e6e', error: '#dc3545', info: '#1a73e8' };
  toast.style.cssText = 'padding:12px 20px;border-radius:8px;color:#fff;box-shadow:0 4px 12px rgba(0,0,0,0.15);font-family:inherit;font-size:14px;background:' + (colors[type] || colors.info) + ';';
  container.appendChild(toast);
  document.body.appendChild(container);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(() => {
      container.remove();
    }, 300);
  }, 3000);
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    const close = () => closeModal(modalId);
    modal.addEventListener('keydown', function onEsc(e) {
      if (e.key === 'Escape') {
        close();
        modal.removeEventListener('keydown', onEsc);
      }
    });
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
}

function formatDate(dateString) {
  if (!dateString) return '-';
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return dateString;
  return d.toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' });
}

function printPage() {
  window.print();
}

function exportTableToCSV(tableId) {
  const table = document.getElementById(tableId);
  if (!table) {
    if (typeof showToast === 'function') showToast('Table not found.', 'error');
    else alert('Table not found.');
    return;
  }
  const rows = table.querySelectorAll('tr');
  const csv = [];
  rows.forEach(r => {
    const cells = r.querySelectorAll('th, td');
    const row = [];
    cells.forEach(c => {
      let t = (c.textContent || '').trim().replace(/"/g, '""');
      row.push('"' + t + '"');
    });
    csv.push(row.join(','));
  });
  const blob = new Blob([csv.join('\n')], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'export_' + (tableId || 'data') + '_' + new Date().toISOString().slice(0, 10) + '.csv';
  a.click();
  URL.revokeObjectURL(a.href);
  if (typeof showToast === 'function') showToast('Export completed.', 'success');
  else alert('Export completed.');
}
