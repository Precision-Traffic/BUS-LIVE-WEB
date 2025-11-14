import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface ReviewsItem {
  id: number;
  menteeNickname: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface GetDetailResponse {
  id: number;
  userId: number;
  user: User;
  university: string;
  major: string;
  introduction: string;
  experience: string;
  detailedInfo: string;
  availableSlots: number;
  rating: number;
  reviewCount: number;
  reviews: ReviewsItem[];
}

const getDetail = async (params: { params?: Record<string, any> }): Promise<GetDetailResponse> => {
  const res = await axiosInstance.get<GetDetailResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetDetail = (params?: Record<string, any>) => {
  return useQuery<GetDetailResponse, AxiosError>({
    queryKey: [QueryKeys.mentors.getDetail, params],
    queryFn: () => getDetail({ params }),
  });
};

export default useGetDetail;