import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface NewslettersItem {
  id: number;
  title: string;
  content: string;
  thumbnailImage: string;
  author: Author;
  likeCount: number;
  viewCount: number;
  publishedAt: string;
}

export interface GetListResponse {
  newsletters: NewslettersItem[];
  total: number;
  page: number;
  pageSize: number;
}

const getList = async (params: { params?: Record<string, any> }): Promise<GetListResponse> => {
  const res = await axiosInstance.get<GetListResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetList = (params?: Record<string, any>) => {
  return useQuery<GetListResponse, AxiosError>({
    queryKey: [QueryKeys.newsletters.getList, params],
    queryFn: () => getList({ params }),
  });
};

export default useGetList;