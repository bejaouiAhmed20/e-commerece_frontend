import { api } from "./api";

export const AuthService = {
  login: (data: { email: string; password: string }) => api.post("/auth/login", data),
  register: (data: { fullName: string; email: string; password: string }) => api.post("/auth/register", data),
  logout: () => api.post("/auth/logout"),
  refresh: () => api.post("/auth/refresh"),
  me: () => api.get("/auth/me"),
  forgotPassword: (email: string) => api.post("/auth/forgot-password", { email }),
  resetPassword: (token: string, newPassword: string) => api.post("/auth/reset-password", { token, newPassword }),
};
