import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface WishlistCheckResponse {
  universityId: number;
  isWishlisted: boolean;
}

const wishlistCheck = async (params: { params?: Record<string, any> }): Promise<WishlistCheckResponse> => {
  const res = await axiosInstance.get<WishlistCheckResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useWishlistCheck = (params?: Record<string, any>) => {
  return useQuery<WishlistCheckResponse, AxiosError>({
    queryKey: [QueryKeys.universities.wishlistCheck, params],
    queryFn: () => wishlistCheck({ params }),
  });
};

export default useWishlistCheck;