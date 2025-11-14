import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface GetDetailResponse {
  id: number;
  boardId: number;
  boardName: string;
  title: string;
  content: string;
  images: string[];
  author: Author;
  likeCount: number;
  isLiked: boolean;
  commentCount: number;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

const getDetail = async (params: { params?: Record<string, any> }): Promise<GetDetailResponse> => {
  const res = await axiosInstance.get<GetDetailResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetDetail = (params?: Record<string, any>) => {
  return useQuery<GetDetailResponse, AxiosError>({
    queryKey: [QueryKeys.community.getDetail, params],
    queryFn: () => getDetail({ params }),
  });
};

export default useGetDetail;