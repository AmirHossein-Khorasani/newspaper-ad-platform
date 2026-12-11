import axios from "axios";

const publicApi = axios.create({
  baseURL: "http://127.0.0.1:8000/",
});
publicApi.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (!error.response) {
      error.customMessage = "مشکلی در ارتباط با سرور پیش امده است!";
    }
    return Promise.reject(error);
  },
);
export { publicApi };
