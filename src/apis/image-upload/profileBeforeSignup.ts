import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface ProfileBeforeSignupRequest {
  // TODO: Define request type
}

export interface ProfileBeforeSignupResponse {
  url: string;
  tempId: string;
  expiresAt: string;
  message: string;
}

const profileBeforeSignup = async (params: { data?: ProfileBeforeSignupRequest }): Promise<ProfileBeforeSignupResponse> => {
  const res = await axiosInstance.post<ProfileBeforeSignupResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useProfileBeforeSignup = () => {
  return useMutation<ProfileBeforeSignupResponse, AxiosError, ProfileBeforeSignupRequest>({
    mutationFn: (data) => profileBeforeSignup({ data }),
  });
};

export default useProfileBeforeSignup;