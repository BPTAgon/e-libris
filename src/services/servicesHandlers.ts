import { excuteQueryJson } from "./servicesUtil";
import { excuteQueryProps, fetchContentProps } from "@/types";

export const fetchContent = async ({
  domainUrl,
  requestData,
  endPoints,
}: fetchContentProps) => {
  const servicesConfig: excuteQueryProps = {
    method: "GET",
    url: domainUrl + endPoints,
  };
  try {
    if (requestData) {
      servicesConfig.requestData = requestData;
    }
    return await excuteQueryJson(servicesConfig);
  } catch (error) {
    throw error;
  }
};
