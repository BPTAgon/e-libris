import axios from "axios";
import { notFound } from "next/navigation";

function axiosWrapper() {
  return {
    call: (url: string, method: string, headers: any, requestData?: any) => {
      return axios({
        url: url,
        method: method,
        headers: headers,
        data: requestData,
      })
        .then((response: any) => response.data)
        .catch((error) => {
          throw error;
        });
    },
  };
}

export default axiosWrapper;
