import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface UnblockUserRequest {
  // TODO: Define request type
}

export interface UnblockUserResponse {
  message: string;
}

const unblockUser = async (): Promise<UnblockUserResponse> => {
  const res = await axiosInstance.delete<UnblockUserResponse>(
    `{`
  );
  return res.data;
};

const useUnblockUser = () => {
  return useMutation<UnblockUserResponse, AxiosError, UnblockUserRequest>({
    mutationFn: (data) => unblockUser({ data }),
  });
};

export default useUnblockUser;