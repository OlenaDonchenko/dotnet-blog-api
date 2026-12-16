export interface Post {
  id: string;
  userId: string;
  title: string;
  content: string;
  publishedAt: string;
  categoryId: string;
  categoryName: string;
}

export interface CreatePostDto {
  userId: string;
  title: string;
  content: string;
  categoryId: string;
}

export interface UpdatePostDto {
  title: string;
  content: string;
  categoryId: string;
}

export interface PostFilter {
  q?: string;
  categoryId?: string;
  from?: string;
  to?: string;
}