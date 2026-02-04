import { api } from "./api";

export const UserService = {
  getMe: () => api.get("/users/me"),
  updateMe: (data: { fullName?: string; dateOfBirth?: string; address?: string }) => 
    api.patch("/users/me", data),
  changePassword: (data: { currentPassword: string; newPassword: string }) => 
    api.patch("/users/me/password", data),
};