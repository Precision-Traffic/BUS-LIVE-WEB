import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface LikeRequest {
  // TODO: Define request type
}

export interface LikeResponse {
  newsletterId: number;
  likeCount: number;
  message: string;
}

const like = async (params: { data?: LikeRequest }): Promise<LikeResponse> => {
  const res = await axiosInstance.post<LikeResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useLike = () => {
  return useMutation<LikeResponse, AxiosError, LikeRequest>({
    mutationFn: (data) => like({ data }),
  });
};

export default useLike;