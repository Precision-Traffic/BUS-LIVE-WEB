export interface Author {
  id: number;
  name: string;
  profileImage?: string;
}

export interface Post {
  id: number;
  boardCode: string;
  title: string;
  content: string;
  images?: string[];
  author: Author;
  likeCount: number;
  commentCount: number;
  isLiked?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: number;
  content: string;
  author: Author;
  createdAt: string;
}

export interface PostDetail extends Post {
  comments: Comment[];
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PostListResponse {
  posts: Post[];
  pagination: Pagination;
}

export interface CreatePostRequest {
  boardCode: string;
  title: string;
  content: string;
  images?: string[];
}
