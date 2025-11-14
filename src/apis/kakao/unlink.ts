import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface UnlinkRequest {
  // TODO: Define request type
}

export interface UnlinkResponse {
  id: number;
}

const unlink = async (params: { data?: UnlinkRequest }): Promise<UnlinkResponse> => {
  const res = await axiosInstance.post<UnlinkResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useUnlink = () => {
  return useMutation<UnlinkResponse, AxiosError, UnlinkRequest>({
    mutationFn: (data) => unlink({ data }),
  });
};

export default useUnlink;