import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface SlackNotificationRequest {
  // TODO: Define request type
}

export interface SlackNotificationResponse {
  message: string;
  sentAt: string;
}

const slackNotification = async (params: { data?: SlackNotificationRequest }): Promise<SlackNotificationResponse> => {
  const res = await axiosInstance.post<SlackNotificationResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useSlackNotification = () => {
  return useMutation<SlackNotificationResponse, AxiosError, SlackNotificationRequest>({
    mutationFn: (data) => slackNotification({ data }),
  });
};

export default useSlackNotification;