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

export interface GetRoomsResponse {
  rooms: RoomsItem[];
  total: number;
}

const getRooms = async (params: { params?: Record<string, any> }): Promise<GetRoomsResponse> => {
  const res = await axiosInstance.get<GetRoomsResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetRooms = (params?: Record<string, any>) => {
  return useQuery<GetRoomsResponse, AxiosError>({
    queryKey: [QueryKeys.chat.getRooms, params],
    queryFn: () => getRooms({ params }),
  });
};

export default useGetRooms;