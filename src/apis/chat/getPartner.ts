import { AxiosError } from "axios";
import { axiosInstance } from "@/utils/axiosInstance";
import { QueryKeys } from "../queryKeys";
import { useQuery } from "@tanstack/react-query";

export interface GetPartnerResponse {
  roomId: number;
  partner: Partner;
}

const getPartner = async (params: { params?: Record<string, any> }): Promise<GetPartnerResponse> => {
  const res = await axiosInstance.get<GetPartnerResponse>(
    `{`, { params: params?.params }
  );
  return res.data;
};

const useGetPartner = (params?: Record<string, any>) => {
  return useQuery<GetPartnerResponse, AxiosError>({
    queryKey: [QueryKeys.chat.getPartner, params],
    queryFn: () => getPartner({ params }),
  });
};

export default useGetPartner;