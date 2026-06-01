import axios from 'axios'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

// Request interceptor – attach token if present
api.interceptors.request.use(config => {
  const user = localStorage.getItem('user')
  if (user) {
    const parsed = JSON.parse(user)
    if (parsed?.token) config.headers.Authorization = `Bearer ${parsed.token}`
  }
  return config
})

// Response interceptor – uniform error shape
api.interceptors.response.use(
  res => res,
  err => {
    const message = err.response?.data?.message || err.message || 'Something went wrong'
    return Promise.reject(new Error(message))
  }
)

export const userService = {
  getAll:  ()   => api.get('/users').then(r => r.data),
  getById: (id) => api.get(`/users/${id}`).then(r => r.data),
}

export const postService = {
  getAll:  ()   => api.get('/posts').then(r => r.data),
  getById: (id) => api.get(`/posts/${id}`).then(r => r.data),
}

export default api
