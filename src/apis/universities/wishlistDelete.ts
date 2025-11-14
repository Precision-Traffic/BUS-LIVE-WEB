import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface WishlistDeleteRequest {
  // TODO: Define request type
}

export interface WishlistDeleteResponse {
  message: string;
}

const wishlistDelete = async (): Promise<WishlistDeleteResponse> => {
  const res = await axiosInstance.delete<WishlistDeleteResponse>(
    `{`
  );
  return res.data;
};

const useWishlistDelete = () => {
  return useMutation<WishlistDeleteResponse, AxiosError, WishlistDeleteRequest>({
    mutationFn: (data) => wishlistDelete({ data }),
  });
};

export default useWishlistDelete;