import { useMutation } from '@tanstack/react-query';
import axiosInstance from '@/utils/axiosInstance';
import { authKeys } from './queryKeys';

interface LogoutResponse {
  message: string;
}

/**
 * Logout API Hook
 *
 * 사용자 로그아웃 API입니다.
 *
 * @example
 * ```tsx
 * const { mutate: logout, isPending } = usePostLogout();
 *
 * logout(undefined, {
 *   onSuccess: () => {
 *     localStorage.removeItem('accessToken');
 *     localStorage.removeItem('refreshToken');
 *     router.push('/login');
 *   }
 * });
 * ```
 */
export const usePostLogout = () => {
  return useMutation({
    mutationKey: authKeys.logout(),
    mutationFn: async (): Promise<LogoutResponse> => {
      const response = await axiosInstance.post<LogoutResponse>('/auth/logout');
      return response.data;
    },
  });
};
