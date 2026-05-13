import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('authToken') || null,

  setUser: (user, token) => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('authToken', token);
    set({ user, token });
  },

  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
    set({ user: null, token: null });
  },

  isAuthenticated: () => !!localStorage.getItem('authToken'),
}));

export const useProjectStore = create((set) => ({
  projects: [],
  currentProject: null,
  loading: false,

  setProjects: (projects) => set({ projects }),
  setCurrentProject: (project) => set({ currentProject: project }),
  setLoading: (loading) => set({ loading }),
}));

export const useTestCaseStore = create((set) => ({
  testCases: [],
  generatedTestCases: [],
  loading: false,
  filters: {
    module: '',
    priority: '',
    type: '',
    status: '',
  },

  setTestCases: (testCases) => set({ testCases }),
  setGeneratedTestCases: (testCases) => set({ generatedTestCases: testCases }),
  setLoading: (loading) => set({ loading }),
  setFilters: (filters) => set({ filters }),
}));
