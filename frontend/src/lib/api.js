import axios from 'axios'

// Create axios instance with base URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add token from localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - clear token and redirect to login
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      // Optionally redirect to login page
      if (window.location.pathname !== '/admin/login') {
        window.location.href = '/admin/login'
      }
    }
    return Promise.reject(error)
  }
)

/**
 * Get active notices with pagination
 * @param {number} page - Page number (default: 1)
 * @param {number} limit - Items per page (default: 10)
 * @returns {Promise} Axios response with notices and pagination
 */
export const getNotices = async (page = 1, limit = 10) => {
  const response = await api.get('/notices', {
    params: { page, limit },
  })
  return response.data
}

/**
 * Get all notices (admin only)
 * @param {number} page - Page number (default: 1)
 * @param {number} limit - Items per page (default: 10)
 * @returns {Promise} Axios response with all notices and pagination
 */
export const getAllNotices = async (page = 1, limit = 10) => {
  const response = await api.get('/notices/all', {
    params: { page, limit },
  })
  return response.data
}

/**
 * Get single notice by ID
 * @param {string} id - Notice ID
 * @returns {Promise} Axios response with notice
 */
export const getNotice = async (id) => {
  const response = await api.get(`/notices/${id}`)
  return response.data
}

/**
 * Create a new notice (admin only)
 * @param {Object} body - Notice data {title, description, startDate, endDate?, pinned?}
 * @returns {Promise} Axios response with created notice
 */
export const createNotice = async (body) => {
  const response = await api.post('/notices', body)
  return response.data
}

/**
 * Update a notice (admin only)
 * @param {string} id - Notice ID
 * @param {Object} body - Updated notice data
 * @returns {Promise} Axios response with updated notice
 */
export const updateNotice = async (id, body) => {
  const response = await api.put(`/notices/${id}`, body)
  return response.data
}

/**
 * Delete a notice (admin only)
 * @param {string} id - Notice ID
 * @returns {Promise} Axios response with deleted notice
 */
export const deleteNotice = async (id) => {
  const response = await api.delete(`/notices/${id}`)
  return response.data
}

/**
 * Login user
 * @param {Object} credentials - {email, password}
 * @returns {Promise} Axios response with token and user info
 */
export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials)
  // Store token and user in localStorage
  if (response.data.token) {
    localStorage.setItem('token', response.data.token)
    localStorage.setItem('user', JSON.stringify(response.data.user))
  }
  return response.data
}

/**
 * Logout user (clears token from localStorage)
 */
export const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

/**
 * Get current user from localStorage
 * @returns {Object|null} User object or null
 */
export const getCurrentUser = () => {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}

/**
 * Check if user is authenticated
 * @returns {boolean} True if token exists
 */
export const isAuthenticated = () => {
  return !!localStorage.getItem('token')
}

/**
 * Get current authenticated user (validates token)
 * @returns {Promise} Axios response with user info
 */
export const getMe = async () => {
  const response = await api.get('/me')
  return response.data
}

// Export the axios instance for custom requests
export default api

