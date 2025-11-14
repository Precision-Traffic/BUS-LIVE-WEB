import { useMutation } from '@tanstack/react-query';
import axiosInstance from '@/utils/axiosInstance';
import type { SignUpRequest, SignUpResponse } from '@/types/auth';
import { authKeys } from './queryKeys';

/**
 * Sign Up API Hook
 *
 * 신규 사용자 회원가입 API입니다.
 *
 * @example
 * ```tsx
 * const { mutate: signUp, isPending } = usePostSignUp();
 *
 * signUp({
 *   email: 'newuser@example.com',
 *   password: 'password123',
 *   name: 'Jane Doe',
 *   region: 'ASIA'
 * }, {
 *   onSuccess: (data) => {
 *     console.log('회원가입 성공:', data);
 *   }
 * });
 * ```
 */
export const usePostSignUp = () => {
  return useMutation({
    mutationKey: authKeys.signup(),
    mutationFn: async (data: SignUpRequest): Promise<SignUpResponse> => {
      const response = await axiosInstance.post<SignUpResponse>('/auth/signup', data);
      return response.data;
    },
  });
};
