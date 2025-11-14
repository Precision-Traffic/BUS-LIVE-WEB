import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface WishlistItem {
  id: number;
  universityId: number;
  koreanName: string;
  englishName: string;
  region: string;
  country: string;
  logo: string;
  addedAt: string;
}

export interface GetByIdResponse {
  wishlist: WishlistItem[];
  total: number;
}

const getById = async (params: { params?: Record<string, any> }): Promise<GetByIdResponse> => {
  const res = await axiosInstance.get<GetByIdResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetById = (params?: Record<string, any>) => {
  return useQuery<GetByIdResponse, AxiosError>({
    queryKey: [QueryKeys.universities.getById, params],
    queryFn: () => getById({ params }),
  });
};

export default useGetById;