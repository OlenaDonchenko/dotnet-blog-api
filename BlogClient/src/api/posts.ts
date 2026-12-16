import { apiClient } from "./client";
import type {
  Post,
  CreatePostDto,
  UpdatePostDto,
  PostFilter,
} from "../types/post";

export const postsApi = {
  getAll: (filter: PostFilter = {}) => {
    const params = new URLSearchParams();

    if (filter.q) params.set("q", filter.q);
    if (filter.categoryId) {
      params.set("categoryId", filter.categoryId);
    }
    if (filter.from) params.set("from", filter.from);
    if (filter.to) params.set("to", filter.to);

    const query = params.toString();

    return apiClient<Post[]>(
      query ? `/posts?${query}` : "/posts"
    );
  },

  getById: (id: string) =>
    apiClient<Post>(`/posts/${id}`),

  create: (data: CreatePostDto) =>
    apiClient<Post>("/posts", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id: string, data: UpdatePostDto) =>
    apiClient<Post>(`/posts/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    apiClient<void>(`/posts/${id}`, {
      method: "DELETE",
    }),
};