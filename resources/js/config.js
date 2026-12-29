export const API_BASE_URL = (
    import.meta.env.VITE_API_BASE_URL || '/api'
).replace(/\/+$/, '');

export const TOKEN_KEY = 'flipplay_token';
export const USER_KEY = 'flipplay_user';
