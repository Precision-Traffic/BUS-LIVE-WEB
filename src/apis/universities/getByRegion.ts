import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface UniversitiesItem {
  id: number;
  koreanName: string;
  englishName: string;
  region: string;
  country: string;
  city: string;
  logo: string;
  establishedYear: number;
  studentCount: number;
}

export interface GetByRegionResponse {
  universities: UniversitiesItem[];
  total: number;
}

const getByRegion = async (params: { params?: Record<string, any> }): Promise<GetByRegionResponse> => {
  const res = await axiosInstance.get<GetByRegionResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetByRegion = (params?: Record<string, any>) => {
  return useQuery<GetByRegionResponse, AxiosError>({
    queryKey: [QueryKeys.universities.getByRegion, params],
    queryFn: () => getByRegion({ params }),
  });
};

export default useGetByRegion;