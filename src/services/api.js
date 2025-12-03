const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('access_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    if (response.status === 401) {
      // Token expired, redirect to login
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user');
      window.location.href = '/';
      throw new Error('Authentication required');
    }
    const error = await response.json().catch(() => ({ detail: 'Unknown error' }));
    throw new Error(error.detail || 'API request failed');
  }
  return response.json();
};

// Authentication API
export const authAPI = {
  register: async (userData) => {
    const response = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    return handleResponse(response);
  },

  login: async (credentials) => {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    return handleResponse(response);
  },

  getCurrentUser: async () => {
    const response = await fetch(`${API_BASE}/auth/me`, {
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  updateProfile: async (profileData) => {
    const response = await fetch(`${API_BASE}/auth/profile`, {
      method: 'PUT',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(profileData),
    });
    return handleResponse(response);
  },

  logout: async () => {
    const response = await fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  }
};

// Video API
export const videoAPI = {
  getVideos: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${API_BASE}/videos/?${queryString}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  getVideo: async (videoId) => {
    const response = await fetch(`${API_BASE}/videos/${videoId}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  uploadVideo: async (formData) => {
    const response = await fetch(`${API_BASE}/videos/`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
      },
      body: formData,
    });
    return handleResponse(response);
  },

  updateVideo: async (videoId, videoData) => {
    const response = await fetch(`${API_BASE}/videos/${videoId}`, {
      method: 'PUT',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(videoData),
    });
    return handleResponse(response);
  },

  deleteVideo: async (videoId) => {
    const response = await fetch(`${API_BASE}/videos/${videoId}`, {
      method: 'DELETE',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  incrementView: async (videoId) => {
    const response = await fetch(`${API_BASE}/videos/${videoId}/view`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  searchVideos: async (searchParams) => {
    const queryString = new URLSearchParams(searchParams).toString();
    const response = await fetch(`${API_BASE}/videos/search?${queryString}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  }
};

// Subscription API
export const subscriptionAPI = {
  subscribe: async (channelId) => {
    const response = await fetch(`${API_BASE}/subscriptions/subscribe/${channelId}`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  unsubscribe: async (channelId) => {
    const response = await fetch(`${API_BASE}/subscriptions/unsubscribe/${channelId}`, {
      method: 'DELETE',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  getSubscriptions: async () => {
    const response = await fetch(`${API_BASE}/subscriptions/`, {
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  }
};

// Watch History API
export const watchHistoryAPI = {
  addToHistory: async (watchData) => {
    const response = await fetch(`${API_BASE}/watch-history/`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(watchData),
    });
    return handleResponse(response);
  },

  getHistory: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${API_BASE}/watch-history/?${queryString}`, {
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  removeFromHistory: async (videoId) => {
    const response = await fetch(`${API_BASE}/watch-history/${videoId}`, {
      method: 'DELETE',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  clearHistory: async () => {
    const response = await fetch(`${API_BASE}/watch-history/`, {
      method: 'DELETE',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  }
};

// Comments API
export const commentAPI = {
  getVideoComments: async (videoId, params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${API_BASE}/comments/video/${videoId}?${queryString}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  createComment: async (commentData) => {
    const response = await fetch(`${API_BASE}/comments/`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(commentData),
    });
    return handleResponse(response);
  },

  updateComment: async (commentId, commentData) => {
    const response = await fetch(`${API_BASE}/comments/${commentId}`, {
      method: 'PUT',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(commentData),
    });
    return handleResponse(response);
  },

  deleteComment: async (commentId) => {
    const response = await fetch(`${API_BASE}/comments/${commentId}`, {
      method: 'DELETE',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  }
};

// Search API
export const searchAPI = {
  addToSearchHistory: async (searchTerm) => {
    const response = await fetch(`${API_BASE}/search/history`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ search_term: searchTerm }),
    });
    return handleResponse(response);
  },

  getSearchHistory: async (limit = 10) => {
    const response = await fetch(`${API_BASE}/search/history?limit=${limit}`, {
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  clearSearchHistory: async () => {
    const response = await fetch(`${API_BASE}/search/history`, {
      method: 'DELETE',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  getSearchSuggestions: async (query, limit = 10) => {
    const response = await fetch(`${API_BASE}/search/suggestions?q=${encodeURIComponent(query)}&limit=${limit}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  }
};

// Categories API
export const categoryAPI = {
  getShorts: async (limit = 10) => {
    const response = await fetch(`${API_BASE}/categories/shorts?limit=${limit}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  getShopping: async (limit = 20) => {
    const response = await fetch(`${API_BASE}/categories/shopping?limit=${limit}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  getMusic: async (limit = 20) => {
    const response = await fetch(`${API_BASE}/categories/music?limit=${limit}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  getLive: async (limit = 20) => {
    const response = await fetch(`${API_BASE}/categories/live?limit=${limit}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  getGaming: async (limit = 20) => {
    const response = await fetch(`${API_BASE}/categories/gaming?limit=${limit}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  getNews: async (limit = 20) => {
    const response = await fetch(`${API_BASE}/categories/news?limit=${limit}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  getSports: async (limit = 20) => {
    const response = await fetch(`${API_BASE}/categories/sports?limit=${limit}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  getCourses: async (limit = 20) => {
    const response = await fetch(`${API_BASE}/categories/courses?limit=${limit}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  },

  getFashion: async (limit = 20) => {
    const response = await fetch(`${API_BASE}/categories/fashion?limit=${limit}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return handleResponse(response);
  }
};