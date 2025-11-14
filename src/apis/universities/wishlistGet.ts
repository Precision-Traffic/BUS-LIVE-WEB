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

export interface WishlistGetResponse {
  wishlist: WishlistItem[];
  total: number;
}

const wishlistGet = async (params: { params?: Record<string, any> }): Promise<WishlistGetResponse> => {
  const res = await axiosInstance.get<WishlistGetResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useWishlistGet = (params?: Record<string, any>) => {
  return useQuery<WishlistGetResponse, AxiosError>({
    queryKey: [QueryKeys.universities.wishlistGet, params],
    queryFn: () => wishlistGet({ params }),
  });
};

export default useWishlistGet;