export const apiClient = {
  // Authentication
  login: async (email, role = 'STUDENT') => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, role }),
    });
    return res.json();
  },

  register: async (userData) => {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    return res.json();
  },

  getCurrentUser: async (userId) => {
    const res = await fetch(`/api/auth/me${userId ? `?userId=${userId}` : ''}`);
    return res.json();
  },

  getAllUsers: async () => {
    const res = await fetch('/api/users');
    return res.json();
  },

  // Subjects & Topics
  getSubjects: async () => {
    const res = await fetch('/api/subjects');
    return res.json();
  },

  getSubjectDetails: async (id) => {
    const res = await fetch(`/api/subjects/${id}`);
    return res.json();
  },

  createSubject: async (data) => {
    const res = await fetch('/api/subjects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  getTopics: async (subjectId) => {
    const res = await fetch(subjectId ? `/api/subjects/${subjectId}/topics` : '/api/topics');
    return res.json();
  },

  createTopic: async (data) => {
    const res = await fetch('/api/topics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // Questions
  getQuestions: async (filter) => {
    const query = new URLSearchParams();
    if (filter?.subjectId) query.append('subjectId', filter.subjectId);
    if (filter?.topicId) query.append('topicId', filter.topicId);
    const res = await fetch(`/api/questions?${query.toString()}`);
    return res.json();
  },

  createQuestion: async (questionData) => {
    const res = await fetch('/api/questions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(questionData),
    });
    return res.json();
  },

  // Assessments
  getAssessments: async () => {
    const res = await fetch('/api/assessments');
    return res.json();
  },

  getAssessmentDetails: async (id) => {
    const res = await fetch(`/api/assessments/${id}`);
    return res.json();
  },

  createAssessment: async (data) => {
    const res = await fetch('/api/assessments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  submitAssessment: async (assessmentId, payload) => {
    const res = await fetch(`/api/assessments/${assessmentId}/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  getAttempts: async (studentId) => {
    const res = await fetch(`/api/attempts${studentId ? `?studentId=${studentId}` : ''}`);
    return res.json();
  },

  getAttemptById: async (id) => {
    const res = await fetch(`/api/attempts/${id}`);
    return res.json();
  },

  // Learning Gaps & Recommendations
  getLearningGaps: async (studentId) => {
    const res = await fetch(`/api/ai/learning-gaps${studentId ? `?studentId=${studentId}` : ''}`);
    return res.json();
  },

  getRecommendations: async (studentId) => {
    const res = await fetch(`/api/ai/recommendations${studentId ? `?studentId=${studentId}` : ''}`);
    return res.json();
  },

  updateRecommendationStatus: async (id, status) => {
    const res = await fetch(`/api/ai/recommendations/${id}/status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    return res.json();
  },

  predictGap: async (input) => {
    const res = await fetch('/api/ai/predict-gap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    return res.json();
  },

  askGeminiTutor: async (payload) => {
    const res = await fetch('/api/ai/gemini-tutor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  // Analytics
  getStudentDashboard: async (studentId) => {
    const res = await fetch(`/api/students/dashboard?studentId=${studentId}`);
    return res.json();
  },

  getCohortAnalytics: async () => {
    const res = await fetch('/api/admin/cohort-analytics');
    return res.json();
  },

  // ML Lab Dataset
  getDataset: async (count = 200) => {
    const res = await fetch(`/api/ml/dataset?count=${count}`);
    return res.json();
  },
};
