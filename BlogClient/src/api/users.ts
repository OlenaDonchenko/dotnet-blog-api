import { apiClient } from "./client";
import type {
  User,
  CreateUserDto,
  UpdateUserDto,
} from "../types/user";
import type { Post } from "../types/post";

export const usersApi = {
  getAll: () =>
    apiClient<User[]>("/users"),

  getById: (id: string) =>
    apiClient<User>(`/users/${id}`),

  create: (data: CreateUserDto) =>
    apiClient<User>("/users", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id: string, data: UpdateUserDto) =>
    apiClient<User>(`/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    apiClient<void>(`/users/${id}`, {
      method: "DELETE",
    }),

  getPosts: (id: string) =>
    apiClient<Post[]>(`/users/${id}/posts`),
};