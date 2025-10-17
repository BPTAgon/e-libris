import axios from "axios";

function axiosWrapper() {
  return {
    call: async <T = any>(
      url: string,
      method: string,
      headers: any,
      requestData?: any,
    ): Promise<T> => {
      try {
        const response = await axios({
          url,
          method,
          headers,
          data: requestData,
        });
        return response.data as T;
      } catch (error) {
        throw error;
      }
    },
  };
}

export default axiosWrapper;
