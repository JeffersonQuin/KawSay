import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Interceptor para añadir token a todas las peticiones
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Servicios de autenticación
export const authService = {
  login(credentials) {
    return api.post('/login', credentials)
  },
  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
  }
}

// Servicios de idiomas
export const idiomaService = {
  getAll() {
    return api.get('/idiomas')
  },
  create(data) {
    return api.post('/nuevo_idioma', data)
  },
  getById(id) {
    return api.get(`/idioma/${id}`)
  },
  addPalabra(idIdioma, data) {
    return api.post(`/idioma/${idIdioma}/palabra`, data)
  },
  getPalabras(idIdioma) {
    return api.get(`/idioma/${idIdioma}/palabras`)
  }
}

export default api