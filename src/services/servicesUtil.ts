import axiosWrapper from "./axiosWrapper";
import { excuteQueryProps } from "@/types";
import { getServicesHeader } from "./servicesHeader";

export const excuteQueryJson = async <T = any>(
  servicesConfig: excuteQueryProps,
): Promise<T> => {
  const { method, url, requestData } = servicesConfig;

  try {
    const response = await axiosWrapper().call<T>(
      url,
      method,
      getServicesHeader(),
      requestData,
    );

    return response;
  } catch (error) {
    throw error;
  }
};
