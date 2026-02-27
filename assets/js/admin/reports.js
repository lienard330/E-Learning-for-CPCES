document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Admin';
    document.getElementById('userAvatar').textContent = (session.name || 'A').charAt(0).toUpperCase();
  }
});

function generateReport() {
  const type = document.getElementById('reportType').value;
  const head = document.getElementById('reportHead');
  const body = document.getElementById('reportBody');
  document.getElementById('reportOutput').style.display = 'block';

  if (type === 'academic') {
    head.innerHTML = '<th>Grade Level</th><th>Total Students</th><th>Average</th><th>Pass Rate</th>';
    body.innerHTML = '<tr><td>Grade 1</td><td>25</td><td>82%</td><td>88%</td></tr><tr><td>Grade 2</td><td>28</td><td>85%</td><td>92%</td></tr>';
  } else if (type === 'class') {
    head.innerHTML = '<th>Section</th><th>Subject</th><th>Average</th><th>At-Risk</th>';
    body.innerHTML = '<tr><td>Section A - Grade 1</td><td>Math</td><td>84%</td><td>2</td></tr><tr><td>Section B - Grade 1</td><td>English</td><td>88%</td><td>1</td></tr>';
  } else {
    head.innerHTML = '<th>Student</th><th>Assignment</th><th>Subject</th><th>Status</th>';
    body.innerHTML = '<tr><td>Jose Morales</td><td>Math Worksheet 2</td><td>Math</td><td>Missing</td></tr><tr><td>Elena Fernandez</td><td>Science Report</td><td>Science</td><td>Missing</td></tr>';
  }
  showToast('Report generated', 'success');
}

function exportToExcel() {
  exportTableToCSV('reportTable');
}

function exportToPdf() {
  showToast('PDF export (mock) - Use Print to PDF', 'info');
}
