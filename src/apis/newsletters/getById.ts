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

export interface GetByIdResponse {
  newsletters: NewslettersItem[];
  total: number;
  page: number;
  pageSize: number;
}

const getById = async (params: { params?: Record<string, any> }): Promise<GetByIdResponse> => {
  const res = await axiosInstance.get<GetByIdResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetById = (params?: Record<string, any>) => {
  return useQuery<GetByIdResponse, AxiosError>({
    queryKey: [QueryKeys.newsletters.getById, params],
    queryFn: () => getById({ params }),
  });
};

export default useGetById;