/**
 * data.js - Sample data and localStorage initialization
 * Calbayog Pilot Central Elementary School E-Learning System
 * Never overwrites existing localStorage data on reload
 */

const DB_KEYS = {
  SESSION: 'cpcss_session',
  USERS: 'cpcss_users',
  SCHOOL_YEARS: 'cpcss_schoolYears',
  SECTIONS: 'cpcss_sections',
  SUBJECTS: 'cpcss_subjects',
  TEACHER_ASSIGNMENTS: 'cpcss_teacherAssignments',
  LESSONS: 'cpcss_lessons',
  ASSIGNMENTS: 'cpcss_assignments',
  SUBMISSIONS: 'cpcss_submissions',
  QUIZZES: 'cpcss_quizzes',
  QUESTIONS: 'cpcss_questions',
  QUIZ_RESULTS: 'cpcss_quizResults',
  GRADES: 'cpcss_grades',
  ATTENDANCE: 'cpcss_attendance',
  ANNOUNCEMENTS: 'cpcss_announcements',
  CONCERNS: 'cpcss_concerns',
  ACTIVITY_LOGS: 'cpcss_activityLogs',
  SCHOOL_SETTINGS: 'cpcss_schoolSettings',
  LESSON_COMPLETIONS: 'cpcss_lessonCompletions'
};

const SAMPLE_DATA = {
  users: [
    { id: 'U001', name: 'Maria Santos', username: 'admin', email: 'admin@school.com', role: 'admin', password: 'admin123', status: 'active' },
    { id: 'U002', name: 'Juan Dela Cruz', username: 'juan.teacher', email: 'teacher@school.com', role: 'teacher', password: 'teacher123', status: 'active', gradeLevel: 'Grade 1', section: 'Section A', subjects: ['S1', 'S2'] },
    { id: 'U003', name: 'Ana Reyes', username: 'ana.reyes', email: 'ana.reyes@school.com', role: 'teacher', password: 'teacher123', status: 'active', gradeLevel: 'Grade 2', section: 'Section B', subjects: ['S2', 'S3'] },
    { id: 'U004', name: 'Miguel Garcia', username: 'miguel.student', email: 'student@school.com', role: 'student', password: 'student123', status: 'active', gradeLevel: 'Grade 1', section: 'Section A' },
    { id: 'U005', name: 'Maria Clara Santiago', username: 'maria.student', email: 'maria.santiago@school.com', role: 'student', password: 'student123', status: 'active', gradeLevel: 'Grade 1', section: 'Section A' },
    { id: 'U006', name: 'Jose Rizal Morales', username: 'jose.student', email: 'jose.morales@school.com', role: 'student', password: 'student123', status: 'active', gradeLevel: 'Grade 1', section: 'Section B' },
    { id: 'U007', name: 'Elena Fernandez', username: 'elena.student', email: 'elena.fernandez@school.com', role: 'student', password: 'student123', status: 'active', gradeLevel: 'Grade 2', section: 'Section A' }
  ],
  schoolYears: [
    { id: 'SY001', year: '2024-2025', currentQuarter: 1, status: 'active' }
  ],
  sections: [
    { id: 'SEC001', name: 'Section A', gradeLevel: 'Grade 1', adviserId: 'U002' },
    { id: 'SEC002', name: 'Section B', gradeLevel: 'Grade 1', adviserId: 'U002' },
    { id: 'SEC003', name: 'Section A', gradeLevel: 'Grade 2', adviserId: 'U003' }
  ],
  subjects: [
    { id: 'S1', name: 'Math', gradeLevel: 'Grade 1' },
    { id: 'S2', name: 'English', gradeLevel: 'Grade 1' },
    { id: 'S3', name: 'Science', gradeLevel: 'Grade 1' },
    { id: 'S4', name: 'Filipino', gradeLevel: 'Grade 1' },
    { id: 'S5', name: 'Araling Panlipunan', gradeLevel: 'Grade 1' },
    { id: 'S6', name: 'MAPEH', gradeLevel: 'Grade 1' },
    { id: 'S7', name: 'EPP/TLE', gradeLevel: 'Grade 1' },
    { id: 'S8', name: 'Values Education', gradeLevel: 'Grade 1' }
  ],
  teacherAssignments: [
    { teacherId: 'U002', gradeLevel: 'Grade 1', sectionId: 'SEC001', subjectIds: ['S1', 'S2'] },
    { teacherId: 'U002', gradeLevel: 'Grade 1', sectionId: 'SEC002', subjectIds: ['S1', 'S2'] },
    { teacherId: 'U003', gradeLevel: 'Grade 2', sectionId: 'SEC003', subjectIds: ['S2', 'S3'] }
  ],
  lessons: [
    { id: 'L001', title: 'Introduction to Numbers 1-10', subjectId: 'S1', teacherId: 'U002', quarter: 1, week: 1, format: 'Text', content: 'Learn to count from 1 to 10. Practice writing numbers.', scheduleDate: '2024-08-15', status: 'published', completedBy: ['U004', 'U005'] },
    { id: 'L002', title: 'Basic Addition', subjectId: 'S1', teacherId: 'U002', quarter: 1, week: 2, format: 'Video', content: 'https://www.youtube.com/embed/dQw4w9WgXcQ', scheduleDate: '2024-08-22', status: 'published', completedBy: ['U004'] },
    { id: 'L003', title: 'Alphabet A-M', subjectId: 'S2', teacherId: 'U002', quarter: 1, week: 1, format: 'Text', content: 'Learn letters A through M with examples.', scheduleDate: '2024-08-16', status: 'published', completedBy: [] }
  ],
  assignments: [
    { id: 'A001', title: 'Math Worksheet 1', instructions: 'Complete the addition problems.', subjectId: 'S1', sectionId: 'SEC001', teacherId: 'U002', deadline: '2024-09-01', maxScore: 20, rubric: '5 points each', allowUpload: true, submissions: [] },
    { id: 'A002', title: 'English Essay', instructions: 'Write 3 sentences about your family.', subjectId: 'S2', sectionId: 'SEC001', teacherId: 'U002', deadline: '2024-09-05', maxScore: 15, rubric: 'Content and grammar', allowUpload: false, submissions: [] }
  ],
  submissions: [
    { id: 'SUB001', assignmentId: 'A001', studentId: 'U004', submittedDate: '2024-08-28', fileName: 'worksheet.pdf', textAnswer: '', score: 18, feedback: 'Good work!', status: 'graded' },
    { id: 'SUB002', assignmentId: 'A001', studentId: 'U005', submittedDate: '2024-08-30', fileName: 'maria_worksheet.pdf', textAnswer: '', score: null, feedback: '', status: 'pending' }
  ],
  quizzes: [
    { id: 'Q001', title: 'Math Quiz - Numbers', subjectId: 'S1', sectionId: 'SEC001', teacherId: 'U002', timeLimit: 15, availableFrom: '2024-08-20', availableTo: '2024-09-10', attemptsAllowed: 2, questions: [], results: [] }
  ],
  questions: [
    { id: 'QU001', quizId: 'Q001', type: 'multiple_choice', questionText: 'What is 2 + 3?', options: ['3', '4', '5', '6'], correctAnswer: '5' },
    { id: 'QU002', quizId: 'Q001', type: 'true_false', questionText: '5 is greater than 3.', options: ['True', 'False'], correctAnswer: 'True' },
    { id: 'QU003', quizId: 'Q001', type: 'identification', questionText: 'How many sides does a triangle have?', options: [], correctAnswer: '3' }
  ],
  quizResults: [
    { id: 'QR001', quizId: 'Q001', studentId: 'U004', score: 2, total: 3, dateTaken: '2024-08-25', answers: ['5', 'True', '3'] }
  ],
  grades: [
    { studentId: 'U004', subjectId: 'S1', quarter: 1, activityScores: [18], quizScores: [67], computedGrade: 85, finalGrade: 85, remarks: 'Very Good' },
    { studentId: 'U004', subjectId: 'S2', quarter: 1, activityScores: [], quizScores: [], computedGrade: 90, finalGrade: 90, remarks: 'Excellent' },
    { studentId: 'U004', subjectId: 'S3', quarter: 1, activityScores: [], quizScores: [], computedGrade: 88, finalGrade: 88, remarks: 'Very Good' },
    { studentId: 'U005', subjectId: 'S1', quarter: 1, activityScores: [], quizScores: [], computedGrade: 72, finalGrade: 72, remarks: 'Fair' },
    { studentId: 'U006', subjectId: 'S1', quarter: 1, activityScores: [], quizScores: [], computedGrade: 68, finalGrade: 68, remarks: 'Needs Improvement' }
  ],
  attendance: [
    { date: '2024-08-26', sectionId: 'SEC001', records: [
      { studentId: 'U004', status: 'present', remarks: '' },
      { studentId: 'U005', status: 'present', remarks: '' }
    ]}
  ],
  announcements: [
    { id: 'ANN001', title: 'Welcome Back to School!', type: 'school', targetSection: null, content: 'We welcome all students and parents to the new school year.', scheduleDate: '2024-08-12', postedBy: 'U001' },
    { id: 'ANN002', title: 'Math Homework Due', type: 'class', targetSection: 'SEC001', content: 'Math Worksheet 1 is due on September 1.', scheduleDate: '2024-08-25', postedBy: 'U002' }
  ],
  concerns: [],
  activityLogs: [
    { timestamp: '2024-08-26 09:00', userId: 'U001', action: 'Login', details: 'Admin logged in' },
    { timestamp: '2024-08-26 09:15', userId: 'U002', action: 'Create Lesson', details: 'Created Basic Addition lesson' },
    { timestamp: '2024-08-26 10:00', userId: 'U004', action: 'Submit Assignment', details: 'Submitted Math Worksheet 1' }
  ],
  schoolSettings: {
    schoolName: 'Calbayog Pilot Central Elementary School',
    address: '123 School Street, Calbayog City',
    email: 'info@calbayogpilot.edu',
    phone: '+63 123 456 7890',
    currentSchoolYear: '2024-2025',
    currentQuarter: 1,
    gradeLevels: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'],
    passwordPolicy: 'medium',
    sessionTimeout: 30,
    maxLoginAttempts: 3,
    twoFactorAuth: false
  },
  lessonCompletions: []
};

/** Global DB object - reads from localStorage */
const DB = {
  get(key) {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : null;
    } catch (e) {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  },
  get session() { return this.get(DB_KEYS.SESSION); },
  set session(v) { this.set(DB_KEYS.SESSION, v); },
  get users() { return this.get(DB_KEYS.USERS) || []; },
  set users(v) { this.set(DB_KEYS.USERS, v); },
  get schoolYears() { return this.get(DB_KEYS.SCHOOL_YEARS) || []; },
  set schoolYears(v) { this.set(DB_KEYS.SCHOOL_YEARS, v); },
  get sections() { return this.get(DB_KEYS.SECTIONS) || []; },
  set sections(v) { this.set(DB_KEYS.SECTIONS, v); },
  get subjects() { return this.get(DB_KEYS.SUBJECTS) || []; },
  set subjects(v) { this.set(DB_KEYS.SUBJECTS, v); },
  get teacherAssignments() { return this.get(DB_KEYS.TEACHER_ASSIGNMENTS) || []; },
  set teacherAssignments(v) { this.set(DB_KEYS.TEACHER_ASSIGNMENTS, v); },
  get lessons() { return this.get(DB_KEYS.LESSONS) || []; },
  set lessons(v) { this.set(DB_KEYS.LESSONS, v); },
  get assignments() { return this.get(DB_KEYS.ASSIGNMENTS) || []; },
  set assignments(v) { this.set(DB_KEYS.ASSIGNMENTS, v); },
  get submissions() { return this.get(DB_KEYS.SUBMISSIONS) || []; },
  set submissions(v) { this.set(DB_KEYS.SUBMISSIONS, v); },
  get quizzes() { return this.get(DB_KEYS.QUIZZES) || []; },
  set quizzes(v) { this.set(DB_KEYS.QUIZZES, v); },
  get questions() { return this.get(DB_KEYS.QUESTIONS) || []; },
  set questions(v) { this.set(DB_KEYS.QUESTIONS, v); },
  get quizResults() { return this.get(DB_KEYS.QUIZ_RESULTS) || []; },
  set quizResults(v) { this.set(DB_KEYS.QUIZ_RESULTS, v); },
  get grades() { return this.get(DB_KEYS.GRADES) || []; },
  set grades(v) { this.set(DB_KEYS.GRADES, v); },
  get attendance() { return this.get(DB_KEYS.ATTENDANCE) || []; },
  set attendance(v) { this.set(DB_KEYS.ATTENDANCE, v); },
  get announcements() { return this.get(DB_KEYS.ANNOUNCEMENTS) || []; },
  set announcements(v) { this.set(DB_KEYS.ANNOUNCEMENTS, v); },
  get concerns() { return this.get(DB_KEYS.CONCERNS) || []; },
  set concerns(v) { this.set(DB_KEYS.CONCERNS, v); },
  get activityLogs() { return this.get(DB_KEYS.ACTIVITY_LOGS) || []; },
  set activityLogs(v) { this.set(DB_KEYS.ACTIVITY_LOGS, v); },
  get schoolSettings() { return this.get(DB_KEYS.SCHOOL_SETTINGS) || SAMPLE_DATA.schoolSettings; },
  set schoolSettings(v) { this.set(DB_KEYS.SCHOOL_SETTINGS, v); },
  get lessonCompletions() { return this.get(DB_KEYS.LESSON_COMPLETIONS) || []; },
  set lessonCompletions(v) { this.set(DB_KEYS.LESSON_COMPLETIONS, v); }
};

/** Initialize localStorage with sample data only if empty */
function initializeData() {
  if (localStorage.getItem(DB_KEYS.USERS)) return;
  localStorage.setItem(DB_KEYS.USERS, JSON.stringify(SAMPLE_DATA.users));
  localStorage.setItem(DB_KEYS.SCHOOL_YEARS, JSON.stringify(SAMPLE_DATA.schoolYears));
  localStorage.setItem(DB_KEYS.SECTIONS, JSON.stringify(SAMPLE_DATA.sections));
  localStorage.setItem(DB_KEYS.SUBJECTS, JSON.stringify(SAMPLE_DATA.subjects));
  localStorage.setItem(DB_KEYS.TEACHER_ASSIGNMENTS, JSON.stringify(SAMPLE_DATA.teacherAssignments));
  localStorage.setItem(DB_KEYS.LESSONS, JSON.stringify(SAMPLE_DATA.lessons));
  localStorage.setItem(DB_KEYS.ASSIGNMENTS, JSON.stringify(SAMPLE_DATA.assignments));
  localStorage.setItem(DB_KEYS.SUBMISSIONS, JSON.stringify(SAMPLE_DATA.submissions));
  localStorage.setItem(DB_KEYS.QUIZZES, JSON.stringify(SAMPLE_DATA.quizzes));
  localStorage.setItem(DB_KEYS.QUESTIONS, JSON.stringify(SAMPLE_DATA.questions));
  localStorage.setItem(DB_KEYS.QUIZ_RESULTS, JSON.stringify(SAMPLE_DATA.quizResults));
  localStorage.setItem(DB_KEYS.GRADES, JSON.stringify(SAMPLE_DATA.grades));
  localStorage.setItem(DB_KEYS.ATTENDANCE, JSON.stringify(SAMPLE_DATA.attendance));
  localStorage.setItem(DB_KEYS.ANNOUNCEMENTS, JSON.stringify(SAMPLE_DATA.announcements));
  localStorage.setItem(DB_KEYS.CONCERNS, JSON.stringify(SAMPLE_DATA.concerns));
  localStorage.setItem(DB_KEYS.ACTIVITY_LOGS, JSON.stringify(SAMPLE_DATA.activityLogs));
  localStorage.setItem(DB_KEYS.SCHOOL_SETTINGS, JSON.stringify(SAMPLE_DATA.schoolSettings));
  localStorage.setItem(DB_KEYS.LESSON_COMPLETIONS, JSON.stringify(SAMPLE_DATA.lessonCompletions));
}

if (typeof window !== 'undefined') {
  initializeData();
}
