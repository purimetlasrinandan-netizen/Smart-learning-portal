// Simulate network delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Helper to get and set data in localStorage
const getFromStorage = (key, defaultValue = []) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

const saveToStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Initial mock data setup if none exists
const initializeMockData = () => {
  if (!localStorage.getItem('users')) {
    saveToStorage('users', [
      { id: '1', name: 'John Doe', role: 'teacher', email: 'teacher@portal.com', password: 'password123' },
      { id: '2', name: 'Jane Smith', role: 'student', email: 'student@portal.com', password: 'password123' }
    ]);
  }
};

initializeMockData();

export const api = {
  login: async (email, password, role, department) => {
    await delay(500);
    const users = getFromStorage('users');
    const user = users.find(u => u.email === email && u.password === password && u.role === role);
    if (!user) throw new Error('Invalid credentials or role');
    
    if (role === 'teacher') {
      user.department = department;
      saveToStorage('users', users);
    }
    
    // Simulate a JWT token
    const token = `mock-jwt-token-${user.id}-${Date.now()}`;
    return { user: { id: user.id, name: user.name, role: user.role, email: user.email, department: user.department }, token };
  },

  register: async (name, email, password, role, department) => {
    await delay(500);
    const users = getFromStorage('users');
    const existingUser = users.find(u => u.email === email);
    if (existingUser) throw new Error('Email is already registered');

    const newUser = {
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2),
      name,
      email,
      password,
      role,
      ...(role === 'teacher' && { department })
    };

    users.push(newUser);
    saveToStorage('users', users);

    // Auto-login after registration
    const token = `mock-jwt-token-${newUser.id}-${Date.now()}`;
    return { user: { id: newUser.id, name: newUser.name, role: newUser.role, email: newUser.email, department: newUser.department }, token };
  },

  // --- Assignments ---
  getAssignments: async () => {
    await delay(300);
    return getFromStorage('assignments');
  },

  getAssignmentById: async (id) => {
    await delay(300);
    const assignments = getFromStorage('assignments');
    return assignments.find(a => a.id === id);
  },

  createAssignment: async (assignmentData, teacherId) => {
    await delay(500);
    const users = getFromStorage('users');
    const teacher = users.find(u => u.id === teacherId);
    
    const assignments = getFromStorage('assignments');
    const newAssignment = {
      ...assignmentData,
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2),
      createdBy: teacherId,
      department: teacher ? teacher.department : null,
      createdAt: new Date().toISOString()
    };
    assignments.push(newAssignment);
    saveToStorage('assignments', assignments);
    return newAssignment;
  },

  deleteAssignment: async (id) => {
    await delay(300);
    const assignments = getFromStorage('assignments');
    const updatedAssignments = assignments.filter(a => a.id !== id);
    saveToStorage('assignments', updatedAssignments);
    
    // Also cleanup submissions for this assignment
    const submissions = getFromStorage('submissions');
    const updatedSubmissions = submissions.filter(s => s.assignmentId !== id);
    saveToStorage('submissions', updatedSubmissions);
  },

  // --- Submissions ---
  getSubmissionsByAssignment: async (assignmentId) => {
    await delay(300);
    const submissions = getFromStorage('submissions');
    const users = getFromStorage('users');
    
    return submissions
      .filter(s => s.assignmentId === assignmentId)
      .map(s => {
        const student = users.find(u => u.id === s.studentId);
        return {
          ...s,
          studentName: student ? student.name : 'Unknown Student'
        };
      });
  },

  getStudentSubmission: async (assignmentId, studentId) => {
    await delay(300);
    const submissions = getFromStorage('submissions');
    return submissions.find(s => s.assignmentId === assignmentId && s.studentId === studentId);
  },

  submitAssignment: async (assignmentId, studentId, fileData) => {
    await delay(800);
    const submissions = getFromStorage('submissions');
    
    // Check if already submitted
    const existingIndex = submissions.findIndex(s => s.assignmentId === assignmentId && s.studentId === studentId);
    
    const submission = {
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2),
      assignmentId,
      studentId,
      fileName: fileData.name,
      fileContent: fileData.content,
      submittedAt: new Date().toISOString(),
      marks: null,
      grade: null,
      feedback: null
    };

    if (existingIndex >= 0) {
      submissions[existingIndex] = { ...submissions[existingIndex], ...submission };
    } else {
      submissions.push(submission);
    }
    
    saveToStorage('submissions', submissions);
    return submission;
  },

  gradeSubmission: async (submissionId, gradeData) => {
    await delay(500);
    const submissions = getFromStorage('submissions');
    const index = submissions.findIndex(s => s.id === submissionId);
    if (index === -1) throw new Error('Submission not found');
    
    submissions[index] = { ...submissions[index], ...gradeData };
    saveToStorage('submissions', submissions);
    return submissions[index];
  }
};
