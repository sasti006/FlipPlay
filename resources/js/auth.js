import api from './api';
import { TOKEN_KEY, USER_KEY } from './config';

export async function register(data) {
    const response = await api.post('/auth/register', data);
    return response.data;
}

export async function login(data) {
    const response = await api.post('/auth/login', data);

    const token = response.data.access_token;
    const user = response.data.user;

    if (token) {
        localStorage.setItem(TOKEN_KEY, token);
    }

    if (user) {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
    }

    return response.data;
}

export async function logout() {
    try {
        await api.post('/auth/logout');
    } finally {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
    }
}

export function getCurrentUser() {
    const user = localStorage.getItem(USER_KEY);

    return user ? JSON.parse(user) : null;
}

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}
