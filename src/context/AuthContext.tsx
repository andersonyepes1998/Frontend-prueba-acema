/* eslint-disable react-hooks/immutability */
/* eslint-disable react-hooks/set-state-in-effect */
import { createContext, useEffect, useState } from "react";
import { store } from "../utils/store";
import { authService, type LoginResponse } from "../features/auth/auth.service";
import { useNotification } from "../hooks/useNotification";


interface User {
  id: number;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<LoginResponse>;
  logout: () => void;
  isAuthenticated: boolean;
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType>(
  {} as AuthContextType
);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(store.getToken());
  const { notify } = useNotification();

  useEffect(() => {
    const storedToken = store.getToken();
    const expiration = store.getExpiration();

    if(!storedToken || !expiration){
      logout();
      return;
    }

    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const response = await authService.login();
    console.log("Respuesta del login:", response);

    const userFound = response.results.find(
      (user) => 
        user.email === email &&
        user.login.password === password
    )

    if(!userFound) {
      notify({
          type: "error",
          message: "Error al iniciar sesión",
          description: "Credenciales incorrectas. Por favor, inténtalo de nuevo."
      })
    }

    const token = userFound?.login.sha256 || "";

    const expiresAt = Date.now() + 15 * 60 * 1000;

    store.setToken(token);
    store.setExpiration(expiresAt);
    setToken(token);


    return response;
  };

  const logout = () => {
    store.removeToken();
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user: null,
        token,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};