// Central API Base URL configuration. By default we call the same-origin
// Vercel proxy to avoid browser SSL errors from the cPanel backend certificate.
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || '/api'
).replace(/\/$/, '');

// Upload paths are served by the backend API, so /uploads/image.png becomes /api/uploads/image.png.
export const API_ORIGIN = (
  import.meta.env.VITE_API_ORIGIN || API_BASE_URL
).replace(/\/$/, '');
