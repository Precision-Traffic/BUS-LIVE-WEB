import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface UnlikeRequest {
  // TODO: Define request type
}

export interface UnlikeResponse {
  newsletterId: number;
  likeCount: number;
  message: string;
}

const unlike = async (): Promise<UnlikeResponse> => {
  const res = await axiosInstance.delete<UnlikeResponse>(
    `{`
  );
  return res.data;
};

const useUnlike = () => {
  return useMutation<UnlikeResponse, AxiosError, UnlikeRequest>({
    mutationFn: (data) => unlike({ data }),
  });
};

export default useUnlike;