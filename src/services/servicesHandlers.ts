import { excuteQueryJson } from "./servicesUtil";
import { excuteQueryProps, fetchContentProps } from "@/types";

export const fetchContent = async <T = any>({
  domainUrl,
  requestData,
  endPoints,
}: fetchContentProps): Promise<T> => {
  const servicesConfig: excuteQueryProps = {
    method: "GET",
    url: domainUrl + endPoints,
  };
  try {
    if (requestData) {
      servicesConfig.requestData = requestData;
    }
    const response = await excuteQueryJson<T>(servicesConfig);
    return response;
  } catch (error) {
    throw error;
  }
};
