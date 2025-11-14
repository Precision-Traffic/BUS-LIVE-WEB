import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface WishlistAddRequest {
  // TODO: Define request type
}

export interface WishlistAddResponse {
  id: number;
  universityId: number;
  userId: number;
  addedAt: string;
  message: string;
}

const wishlistAdd = async (params: { data?: WishlistAddRequest }): Promise<WishlistAddResponse> => {
  const res = await axiosInstance.post<WishlistAddResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useWishlistAdd = () => {
  return useMutation<WishlistAddResponse, AxiosError, WishlistAddRequest>({
    mutationFn: (data) => wishlistAdd({ data }),
  });
};

export default useWishlistAdd;