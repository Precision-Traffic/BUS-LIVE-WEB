import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { useMutation } from "@tanstack/react-query";

export interface SearchFilterRequest {
  // TODO: Define request type
}

export interface ResultsItem {
  id: number;
  universityId: number;
  koreanName: string;
  englishName: string;
  region: string;
  country: string;
  city: string;
  logo: string;
  requiredGpa: number;
  tuitionFee: number;
  majors: string[];
  competitionRate: number;
}

export interface SearchFilterResponse {
  results: ResultsItem[];
  total: number;
  page: number;
  pageSize: number;
}

const searchFilter = async (params: { data?: SearchFilterRequest }): Promise<SearchFilterResponse> => {
  const res = await axiosInstance.post<SearchFilterResponse>(
    `{`, params?.data
  );
  return res.data;
};

const useSearchFilter = () => {
  return useMutation<SearchFilterResponse, AxiosError, SearchFilterRequest>({
    mutationFn: (data) => searchFilter({ data }),
  });
};

export default useSearchFilter;