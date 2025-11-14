import { useMutation } from '@tanstack/react-query';
import axiosInstance from '@/utils/axiosInstance';
import type { LoginRequest, LoginResponse } from '@/types/auth';
import { authKeys } from './queryKeys';

/**
 * Login API Hook
 *
 * 사용자 로그인 API입니다.
 *
 * @example
 * ```tsx
 * const { mutate: login, isPending } = usePostLogin();
 *
 * login({ email: 'user@example.com', password: 'password123' }, {
 *   onSuccess: (data) => {
 *     localStorage.setItem('accessToken', data.accessToken);
 *     console.log('로그인 성공:', data);
 *   }
 * });
 * ```
 */
export const usePostLogin = () => {
  return useMutation({
    mutationKey: authKeys.login(),
    mutationFn: async (data: LoginRequest): Promise<LoginResponse> => {
      const response = await axiosInstance.post<LoginResponse>('/auth/login', data);
      return response.data;
    },
  });
};
