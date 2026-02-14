const TOKEN_KEY = "acema_token";

export const store =  {
    setToken: (token: string) => {
        localStorage.setItem(TOKEN_KEY, token);
    },

    getToken: (): string | null => {
        return localStorage.getItem(TOKEN_KEY);
    },

    removeToken: () => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem("expiresAt");
    },

    setExpiration: (time: number) => {
        localStorage.setItem("expiresAt", time.toString());
    },

    getExpiration: () => {
        const value = localStorage.getItem("expiresAt");
        return value ? parseInt(value, 10) : null;
    }
}