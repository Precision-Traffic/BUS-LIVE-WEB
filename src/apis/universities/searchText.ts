import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface ResultsItem {
  id: number;
  universityId: number;
  koreanName: string;
  englishName: string;
  region: string;
  country: string;
  city: string;
  logo: string;
  competitionRate: number;
  averageGpa: number;
}

export interface SearchTextResponse {
  results: ResultsItem[];
  total: number;
}

const searchText = async (params: { params?: Record<string, any> }): Promise<SearchTextResponse> => {
  const res = await axiosInstance.get<SearchTextResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useSearchText = (params?: Record<string, any>) => {
  return useQuery<SearchTextResponse, AxiosError>({
    queryKey: [QueryKeys.universities.searchText, params],
    queryFn: () => searchText({ params }),
  });
};

export default useSearchText;