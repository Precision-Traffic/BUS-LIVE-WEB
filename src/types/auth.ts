export interface User {
  id: number;
  email: string;
  name: string;
  profileImage?: string;
  region?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface SignUpRequest {
  email: string;
  password: string;
  name: string;
  region: string;
}

export interface SignUpResponse {
  id: number;
  email: string;
  name: string;
  region: string;
  createdAt: string;
}
