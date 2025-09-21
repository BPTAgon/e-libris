import axios from "axios";

function axiosWrapper() {
  return {
    call: (url: string, method: string, headers: any, requestData?: any) => {
      return axios({
        url: url,
        method: method,
        headers: headers,
        data: requestData,
      }).then((response: any) => response.data);
    },
  };
}

export default axiosWrapper;
