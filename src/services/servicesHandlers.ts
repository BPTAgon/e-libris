import { endPoints } from "./servicesURLs";
import { excuteQueryJson } from "./servicesUtil";
import { excuteQueryProps, fetchContentProps } from "@/types";

export const fetchContent = ({ domainUrl, requestData }: fetchContentProps) => {
  const servicesConfig: excuteQueryProps = {
    method: "GET",
    url: domainUrl + endPoints.content,
  };
  if (requestData) {
    servicesConfig.requestData = requestData;
  }
  return excuteQueryJson(servicesConfig);
};
