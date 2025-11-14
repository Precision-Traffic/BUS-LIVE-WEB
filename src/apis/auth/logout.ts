import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface LogoutRequest {
  // TODO: Define request type
}

export interface LogoutResponse {
  message: string;
}

const logout = async (params: { data?: LogoutRequest }): Promise<LogoutResponse> => {
  const res = await axiosInstance.post<LogoutResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useLogout = () => {
  return useMutation<LogoutResponse, AxiosError, LogoutRequest>({
    mutationFn: (data) => logout({ data }),
  });
};

export default useLogout;