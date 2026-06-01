// Central API Base URL configuration.
// Vercel serves the frontend over HTTPS, so the default backend URL must also use HTTPS.
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://houseofsunyoga.com/api'
).replace(/\/$/, '');

// Origin is used for static upload paths like /uploads/image.png.
export const API_ORIGIN = API_BASE_URL.replace(/\/api$/, '');
