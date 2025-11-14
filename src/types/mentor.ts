export interface University {
  id: number;
  name: string;
  country: string;
  logo?: string;
}

export interface Article {
  id: number;
  title: string;
  content: string;
  likeCount: number;
  createdAt: string;
}

export interface Mentor {
  id: number;
  name: string;
  profileImage?: string;
  university: University;
  major: string;
  grade?: number;
  bio: string;
  channels: string[];
  likeCount: number;
  isLiked: boolean;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt?: string;
  updatedAt?: string;
}

export interface MentorDetail extends Mentor {
  articles: Article[];
}

export interface MentorListResponse {
  mentors: Mentor[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
