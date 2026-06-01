// Central API Base URL configuration
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  'http://houseofsunyoga.com/api'
).replace(/\/auth\/?$/, '').replace(/\/$/, '');

// Compute the API origin to serve static uploads correctly
export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '');
