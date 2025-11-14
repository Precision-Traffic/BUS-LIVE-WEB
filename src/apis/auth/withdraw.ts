import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface WithdrawRequest {
  // TODO: Define request type
}

export interface WithdrawResponse {
  message: string;
  withdrawnAt: string;
}

const withdraw = async (): Promise<WithdrawResponse> => {
  const res = await axiosInstance.delete<WithdrawResponse>(
    `{`
  );
  return res.data;
};

const useWithdraw = () => {
  return useMutation<WithdrawResponse, AxiosError, WithdrawRequest>({
    mutationFn: (data) => withdraw({ data }),
  });
};

export default useWithdraw;