import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface ChangePasswordRequest {
  // TODO: Define request type
}

export interface ChangePasswordResponse {
  message: string;
  changedAt: string;
}

const changePassword = async (params: { data?: ChangePasswordRequest }): Promise<ChangePasswordResponse> => {
  const res = await axiosInstance.put<ChangePasswordResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useChangePassword = () => {
  return useMutation<ChangePasswordResponse, AxiosError, ChangePasswordRequest>({
    mutationFn: (data) => changePassword({ data }),
  });
};

export default useChangePassword;