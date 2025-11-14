import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface MessagesItem {
  id: number;
  roomId: number;
  senderId: number;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export interface GetMessagesResponse {
  messages: MessagesItem[];
  total: number;
  page: number;
  pageSize: number;
}

const getMessages = async (params: { params?: Record<string, any> }): Promise<GetMessagesResponse> => {
  const res = await axiosInstance.get<GetMessagesResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetMessages = (params?: Record<string, any>) => {
  return useQuery<GetMessagesResponse, AxiosError>({
    queryKey: [QueryKeys.chat.getMessages, params],
    queryFn: () => getMessages({ params }),
  });
};

export default useGetMessages;