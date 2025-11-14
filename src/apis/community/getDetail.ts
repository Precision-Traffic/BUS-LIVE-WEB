import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface PostsItem {
  id: number;
  title: string;
  content: string;
  author: Author;
  likeCount: number;
  commentCount: number;
  viewCount: number;
  createdAt: string;
}

export interface GetDetailResponse {
  id: number;
  name: string;
  description: string;
  postCount: number;
  icon: string;
  posts: PostsItem[];
  page: number;
  pageSize: number;
  totalPosts: number;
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