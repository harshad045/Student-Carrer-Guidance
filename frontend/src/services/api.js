import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (username, password) => 
    api.post('/auth/login', { username, password }),
  
  register: (userData) => 
    api.post('/auth/register', userData),
  
  getCurrentUser: () => 
    api.get('/auth/me'),
};

export const courseAPI = {
  getAll: () => 
    api.get('/courses'),
  
  getById: (id) => 
    api.get(`/courses/${id}`),
  
  getByType: (type) => 
    api.get(`/courses/type/${type}`),
  
  getGovernment: () => 
    api.get('/courses/government'),
  
  getPrivate: () => 
    api.get('/courses/private'),
  
  getOnline: () => 
    api.get('/courses/online'),
  
  search: (keyword) => 
    api.get(`/courses/search?keyword=${keyword}`),
  
  getByBudget: (maxFees) => 
    api.get(`/courses/budget?maxFees=${maxFees}`),
  
  getByRating: (minRating) => 
    api.get(`/courses/rating?minRating=${minRating}`),
  
  getRecommendations: (interests, careerGoals, budget) => {
    const params = new URLSearchParams();
    if (interests) params.append('interests', interests);
    if (careerGoals) params.append('careerGoals', careerGoals);
    if (budget) params.append('budget', budget);
    return api.get(`/courses/recommendations?${params.toString()}`);
  },
};

export const studentAPI = {
  getProfile: () => 
    api.get('/students/profile'),
  
  updateProfile: (studentData) => 
    api.put('/students/profile', studentData),
};

// Mock-only helpers (frontend demo mode)
const mockDelay = (ms) => new Promise((res) => setTimeout(res, ms));

export const mockAPI = {
  getScholarships: async (filters) => {
    const { scholarships } = await import('../utils/mockData');
    await mockDelay(300);
    return scholarships.filter(s => {
      if (filters?.state && s.state !== filters.state && s.state !== 'ALL') return false;
      if (filters?.category && s.category !== filters.category) return false;
      if (filters?.income && s.maxIncome < filters.income) return false;
      return true;
    });
  },
  getCareerRoadmap: async (courseKey) => {
    const { careerRoadmaps } = await import('../utils/mockData');
    await mockDelay(200);
    return careerRoadmaps[courseKey] || careerRoadmaps.default;
  },
  analyzeSkillGap: async (targetRole, skills) => {
    const { skillCatalog } = await import('../utils/mockData');
    await mockDelay(250);
    const needed = (skillCatalog[targetRole] || []).filter(k => !skills.includes(k));
    return { targetRole, missingSkills: needed };
  },
  chatAI: async (message) => {
    await mockDelay(400);
    return { reply: `AI Assistant (demo): ${message} — here's a helpful suggestion tailored for students in India.` };
  },
  searchAll: async (q, lang) => {
    const { colleges, scholarships } = await import('../utils/mockData');
    await mockDelay(200);
    const ql = q.toLowerCase();
    return {
      colleges: colleges.filter(c => c.name.toLowerCase().includes(ql) || c.city.toLowerCase().includes(ql)),
      scholarships: scholarships.filter(s => s.name.toLowerCase().includes(ql))
    };
  },
  getColleges: async (filters) => {
    const { colleges } = await import('../utils/mockData');
    await mockDelay(200);
    return colleges.filter(c => {
      if (filters?.state && c.state !== filters.state) return false;
      if (filters?.naac && c.naac !== filters.naac) return false;
      if (filters?.nba && !c.nba) return false;
      if (filters?.hostel && !c.hostel) return false;
      if (filters?.transport && !c.transport) return false;
      return true;
    });
  }
};

export default api;
