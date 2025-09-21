import { excuteQueryJson } from "./servicesUtil";
import { excuteQueryProps, fetchContentProps } from "@/types";

export const fetchContent = ({
  domainUrl,
  requestData,
  endPoints,
}: fetchContentProps) => {
  const servicesConfig: excuteQueryProps = {
    method: "GET",
    url: domainUrl + endPoints,
  };
  if (requestData) {
    servicesConfig.requestData = requestData;
  }
  return excuteQueryJson(servicesConfig);
};
