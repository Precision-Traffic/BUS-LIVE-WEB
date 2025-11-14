import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface GetByIdResponse {
  id: number;
  connected_at: string;
  kakao_account: KakaoAccount;
}

const getById = async (params: { params?: Record<string, any> }): Promise<GetByIdResponse> => {
  const res = await axiosInstance.get<GetByIdResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetById = (params?: Record<string, any>) => {
  return useQuery<GetByIdResponse, AxiosError>({
    queryKey: [QueryKeys.kakao.getById, params],
    queryFn: () => getById({ params }),
  });
};

export default useGetById;