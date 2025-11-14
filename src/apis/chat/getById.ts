import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface RoomsItem {
  id: number;
  partner: Partner;
  lastMessage: LastMessage;
  unreadCount: number;
  updatedAt: string;
}

export interface GetByIdResponse {
  rooms: RoomsItem[];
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
    queryKey: [QueryKeys.chat.getById, params],
    queryFn: () => getById({ params }),
  });
};

export default useGetById;