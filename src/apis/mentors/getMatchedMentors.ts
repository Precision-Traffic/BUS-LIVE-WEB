import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface MatchedMentorsItem {
  id: number;
  mentor: Mentor;
  matchedAt: string;
}

export interface GetMatchedMentorsResponse {
  matchedMentors: MatchedMentorsItem[];
  total: number;
}

const getMatchedMentors = async (params: { params?: Record<string, any> }): Promise<GetMatchedMentorsResponse> => {
  const res = await axiosInstance.get<GetMatchedMentorsResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetMatchedMentors = (params?: Record<string, any>) => {
  return useQuery<GetMatchedMentorsResponse, AxiosError>({
    queryKey: [QueryKeys.mentors.getMatchedMentors, params],
    queryFn: () => getMatchedMentors({ params }),
  });
};

export default useGetMatchedMentors;