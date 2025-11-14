import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface ProfileAfterSignupRequest {
  // TODO: Define request type
}

export interface ProfileAfterSignupResponse {
  url: string;
  message: string;
}

const profileAfterSignup = async (params: { data?: ProfileAfterSignupRequest }): Promise<ProfileAfterSignupResponse> => {
  const res = await axiosInstance.post<ProfileAfterSignupResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useProfileAfterSignup = () => {
  return useMutation<ProfileAfterSignupResponse, AxiosError, ProfileAfterSignupRequest>({
    mutationFn: (data) => profileAfterSignup({ data }),
  });
};

export default useProfileAfterSignup;