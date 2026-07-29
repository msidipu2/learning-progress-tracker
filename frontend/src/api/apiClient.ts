const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/v1';

export async function fetchFromAPI(endpoint: string, options: RequestInit = {}) {
  try {
    const token = localStorage.getItem('auth_token');
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(errData.detail || `API Error: ${res.statusText}`);
    }

    return await res.json();
  } catch (err) {
    console.warn(`API request error on ${endpoint}:`, err);
    return null;
  }
}

export const api = {
  // Auth endpoints
  register: (data: any) => fetchFromAPI('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  login: (data: any) => fetchFromAPI('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  getMe: () => fetchFromAPI('/auth/me'),
  updatePersona: (persona: string) => fetchFromAPI(`/auth/me/persona?persona=${persona}`, { method: 'PUT' }),

  // Admin endpoints (User Management - Passwords Excluded!)
  getAdminUsers: () => fetchFromAPI('/admin/users'),
  updateUserRole: (userId: string, role: string) => fetchFromAPI(`/admin/users/${userId}/role?role=${role}`, { method: 'PATCH' }),
  toggleUserStatus: (userId: string, isActive: boolean) => fetchFromAPI(`/admin/users/${userId}/role?is_active=${isActive}`, { method: 'PATCH' }),

  // Workspace endpoints
  getRoadmaps: () => fetchFromAPI('/roadmaps'),
  createRoadmap: (data: any) => fetchFromAPI('/roadmaps', { method: 'POST', body: JSON.stringify(data) }),
  createModule: (data: any) => fetchFromAPI('/modules', { method: 'POST', body: JSON.stringify(data) }),
  createTopic: (data: any) => fetchFromAPI('/topics', { method: 'POST', body: JSON.stringify(data) }),
  updateNotes: (topicId: string, notes: string) => fetchFromAPI(`/topics/${topicId}/notes`, { method: 'PUT', body: JSON.stringify({ notes }) }),
  addResource: (topicId: string, resource: any) => fetchFromAPI(`/topics/${topicId}/resources`, { method: 'POST', body: JSON.stringify(resource) }),
  getHeatmap: () => fetchFromAPI('/analytics/heatmap'),
  getSummary: () => fetchFromAPI('/analytics/summary'),
  seedDatabase: () => fetchFromAPI('/seed', { method: 'POST' }),
};
