import axios from 'axios';

// baseURL is '/api' — the Vite dev server proxy (see vite.config.js)
// forwards anything under /api to the Express server on port 5000.
const api = axios.create({
  baseURL: '/api',
});

// Request interceptor: runs before every single request this instance
// sends. We read the token fresh from localStorage each time rather
// than capturing it once, so a login/logout during the session is
// picked up immediately without re-creating the axios instance.
api.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    const { token } = JSON.parse(userInfo);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;
