import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface GetProfileResponse {
  id: number;
  userId: number;
  university: string;
  major: string;
  introduction: string;
  experience: string;
  detailedInfo: string;
  availableSlots: number;
  rating: number;
  reviewCount: number;
  totalMentees: number;
}

const getProfile = async (params: { params?: Record<string, any> }): Promise<GetProfileResponse> => {
  const res = await axiosInstance.get<GetProfileResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetProfile = (params?: Record<string, any>) => {
  return useQuery<GetProfileResponse, AxiosError>({
    queryKey: [QueryKeys.mentors.getProfile, params],
    queryFn: () => getProfile({ params }),
  });
};

export default useGetProfile;