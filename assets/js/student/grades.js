document.addEventListener('DOMContentLoaded', function() {
  checkSession();
  const session = DB.session;
  if (session) {
    document.getElementById('userName').textContent = session.name || 'Student';
    document.getElementById('userAvatar').textContent = (session.name || 'S').charAt(0).toUpperCase();
  }
  const grades = DB.grades.filter(g => g.studentId === session?.userId);
  const subjects = DB.subjects.filter(s => s.gradeLevel === (session?.gradeLevel || 'Grade 1'));
  const bySubject = {};
  subjects.forEach(s => {
    const g = grades.find(x => x.subjectId === s.id);
    bySubject[s.id] = { q1: g?.quarter === 1 ? g.finalGrade : null, q2: g?.quarter === 2 ? g.finalGrade : null, q3: null, q4: null, final: g?.finalGrade, remarks: g?.remarks };
  });
  grades.forEach(g => {
    if (!bySubject[g.subjectId]) bySubject[g.subjectId] = { q1: null, q2: null, q3: null, q4: null, final: null, remarks: '' };
    if (g.quarter === 1) bySubject[g.subjectId].q1 = g.finalGrade;
    if (g.quarter === 2) bySubject[g.subjectId].q2 = g.finalGrade;
    if (g.quarter === 3) bySubject[g.subjectId].q3 = g.finalGrade;
    if (g.quarter === 4) bySubject[g.subjectId].q4 = g.finalGrade;
    bySubject[g.subjectId].final = g.finalGrade;
    bySubject[g.subjectId].remarks = g.remarks;
  });
  const gradeClass = (v) => {
    if (v == null) return '';
    const n = parseInt(v);
    if (n >= 85) return 'grade-green';
    if (n >= 75) return 'grade-yellow';
    return 'grade-red';
  };
  const fmt = (v) => v != null ? v + '%' : '-';
  document.querySelector('#gradesTable tbody').innerHTML = Object.entries(bySubject).map(([sid, d]) => {
    const s = subjects.find(x => x.id === sid);
    const final = d.final ?? (d.q1 && d.q2 ? ((d.q1 + d.q2) / 2).toFixed(1) : d.q1 ?? d.q2 ?? '-');
    return `<tr>
      <td>${s?.name||'-'}</td>
      <td class="${gradeClass(d.q1)}">${fmt(d.q1)}</td>
      <td class="${gradeClass(d.q2)}">${fmt(d.q2)}</td>
      <td class="${gradeClass(d.q3)}">${fmt(d.q3)}</td>
      <td class="${gradeClass(d.q4)}">${fmt(d.q4)}</td>
      <td class="${gradeClass(final)}">${typeof final === 'number' ? final + '%' : final}</td>
      <td>${d.remarks||'-'}</td>
    </tr>`;
  }).join('') || '<tr><td colspan="7">No grades yet</td></tr>';
});
