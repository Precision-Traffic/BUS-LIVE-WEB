import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface UpdateProfileRequest {
  // TODO: Define request type
}

export interface UpdateProfileResponse {
  id: number;
  email: string;
  nickname: string;
  profileImage: string;
  bio: string;
  phoneNumber: string;
  university: string;
  major: string;
  updatedAt: string;
  message: string;
}

const updateProfile = async (params: { data?: UpdateProfileRequest }): Promise<UpdateProfileResponse> => {
  const res = await axiosInstance.put<UpdateProfileResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useUpdateProfile = () => {
  return useMutation<UpdateProfileResponse, AxiosError, UpdateProfileRequest>({
    mutationFn: (data) => updateProfile({ data }),
  });
};

export default useUpdateProfile;