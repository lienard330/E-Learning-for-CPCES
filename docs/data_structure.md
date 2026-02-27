# localStorage Data Structure

All data is stored in the browser's localStorage under keys prefixed with `cpcss_`.

---

## DB Schema

### session
Current logged-in user.

```json
{
  "userId": "U001",
  "name": "Maria Santos",
  "role": "admin",
  "email": "admin@school.com",
  "gradeLevel": null,
  "section": null
}
```

### users
Array of all system users.

```json
{
  "id": "U001",
  "name": "Maria Santos",
  "username": "admin",
  "email": "admin@school.com",
  "role": "admin",
  "password": "admin123",
  "status": "active",
  "gradeLevel": "Grade 1",
  "section": "Section A",
  "subjects": ["S1", "S2"]
}
```

### schoolYears
```json
{
  "id": "SY001",
  "year": "2024-2025",
  "currentQuarter": 1,
  "status": "active"
}
```

### sections
```json
{
  "id": "SEC001",
  "name": "Section A",
  "gradeLevel": "Grade 1",
  "adviserId": "U002"
}
```

### subjects
```json
{
  "id": "S1",
  "name": "Math",
  "gradeLevel": "Grade 1"
}
```

### teacherAssignments
```json
{
  "teacherId": "U002",
  "gradeLevel": "Grade 1",
  "sectionId": "SEC001",
  "subjectIds": ["S1", "S2"]
}
```

### lessons
```json
{
  "id": "L001",
  "title": "Introduction to Numbers",
  "subjectId": "S1",
  "teacherId": "U002",
  "quarter": 1,
  "week": 1,
  "format": "Text",
  "content": "Lesson content...",
  "scheduleDate": "2024-08-15",
  "status": "published",
  "completedBy": ["U004", "U005"]
}
```

### assignments
```json
{
  "id": "A001",
  "title": "Math Worksheet 1",
  "instructions": "Complete the problems.",
  "subjectId": "S1",
  "sectionId": "SEC001",
  "teacherId": "U002",
  "deadline": "2024-09-01",
  "maxScore": 20,
  "rubric": "5 points each",
  "allowUpload": true,
  "submissions": []
}
```

### submissions
```json
{
  "id": "SUB001",
  "assignmentId": "A001",
  "studentId": "U004",
  "submittedDate": "2024-08-28",
  "fileName": "worksheet.pdf",
  "textAnswer": "",
  "score": 18,
  "feedback": "Good work!",
  "status": "graded"
}
```

### quizzes
```json
{
  "id": "Q001",
  "title": "Math Quiz",
  "subjectId": "S1",
  "sectionId": "SEC001",
  "teacherId": "U002",
  "timeLimit": 15,
  "availableFrom": "2024-08-20",
  "availableTo": "2024-09-10",
  "attemptsAllowed": 2,
  "questions": [],
  "results": []
}
```

### questions
```json
{
  "id": "QU001",
  "quizId": "Q001",
  "type": "multiple_choice",
  "questionText": "What is 2 + 3?",
  "options": ["3", "4", "5", "6"],
  "correctAnswer": "5"
}
```

### quizResults
```json
{
  "id": "QR001",
  "quizId": "Q001",
  "studentId": "U004",
  "score": 2,
  "total": 3,
  "dateTaken": "2024-08-25",
  "answers": []
}
```

### grades
```json
{
  "studentId": "U004",
  "subjectId": "S1",
  "quarter": 1,
  "activityScores": [18],
  "quizScores": [67],
  "computedGrade": 85,
  "finalGrade": 85,
  "remarks": "Very Good"
}
```

### attendance
```json
{
  "date": "2024-08-26",
  "sectionId": "SEC001",
  "records": [
    { "studentId": "U004", "status": "present", "remarks": "" }
  ]
}
```

### announcements
```json
{
  "id": "ANN001",
  "title": "Welcome Back",
  "type": "school",
  "targetSection": null,
  "content": "Welcome to the new school year.",
  "scheduleDate": "2024-08-12",
  "postedBy": "U001"
}
```

### concerns
```json
{
  "id": "C001",
  "studentId": "U004",
  "teacherId": "U002",
  "subject": "S1",
  "message": "I need help with...",
  "dateSent": "2024-08-30"
}
```

### activityLogs
```json
{
  "timestamp": "2024-08-26 09:00",
  "userId": "U001",
  "action": "Login",
  "details": "Admin logged in"
}
```

### schoolSettings
```json
{
  "schoolName": "Calbayog Pilot Central Elementary School",
  "address": "123 School Street, Calbayog City",
  "email": "info@calbayogpilot.edu",
  "phone": "+63 123 456 7890",
  "currentSchoolYear": "2024-2025",
  "currentQuarter": 1,
  "gradeLevels": ["Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6"],
  "passwordPolicy": "medium",
  "sessionTimeout": 30,
  "maxLoginAttempts": 3,
  "twoFactorAuth": false
}
```

### lessonCompletions
```json
{
  "lessonId": "L001",
  "studentId": "U004"
}
```
