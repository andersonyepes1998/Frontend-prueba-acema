import { store } from '../utils/store';

const API_BASE_URL = 'https://randomuser.me/api/';

interface FetchOptions extends RequestInit {
  auth?: string;
}

export const apiFetch = async <T>(
    url:string,
    options: FetchOptions = {}
): Promise<T> => {
    const { auth = false, headers, ...rest } = options;

    const token = store.getToken();

    const response = await fetch(`${API_BASE_URL}${url}`, {
        ...rest,
        headers: {
            'Content-Type': 'application/json',
            ...(auth && token ? { Authorization: `Bearer ${token}` } : {}),
            ...headers,
        }
    })

    if(!response.ok) {
        console.log(`API Error: ${response.status} ${response.statusText}`);
        const error = await response.json();
        throw new Error(`API Fallando: ${error.message || 'Error desconocido'}`)
    }

    return response.json();
}