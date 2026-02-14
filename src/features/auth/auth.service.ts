import { apiFetch } from "../../services/api";

export interface LoginResponse {
  results: {
    email: string;
    login: {
      username: string;
      password: string;
      sha256: string;
    };
  }[];
}

export const authService = {
  login: async () => {
    return apiFetch<LoginResponse>("0.8/?results=100", {
      method: "GET",
    });
  },
};
