import axiosWrapper from "./axiosWrapper";
import { excuteQueryProps } from "@/types";
import { getServicesHeader } from "./servicesHeader";

export const excuteQueryJson = (servicesConfig: excuteQueryProps) => {
  const { method, url, requestData } = servicesConfig;

  // Only include requestData when it's provided
  return axiosWrapper()
    .call(
      url,
      method,
      getServicesHeader(),
      requestData !== undefined ? requestData : undefined,
    )
    .catch((error) => {
      throw error;
    });
};
