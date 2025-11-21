import axios from "axios";
import { API_NOTIFICATION_MESSAGES, SERVICE_URLS } from "../constraints/config";
import { getAccessTokens, getType } from "../utils/common-utils";

const API_URL = "http://localhost:8000";

const axiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    //"content-type":"application/json",
    Accept: "application/json, form-data",
    "Content-Type": "application/json",

    // "Accept": "application/json",
    // "Content-Type": " multipart/form-data"
  },
});

axiosInstance.interceptors.request.use(
  function (config) {
    if (config.TYPE.params) {
      config.params = config.TYPE.params;
    } else if (config.TYPE.query) {
      config.url = config.url + "/" + config.TYPE.query;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  function (response) {
    //stop global loder here
    return proccessResponse(response);
  },
  function (error) {
    //stop global loder here
    // return Promise.reject(proccessError(error));
    return proccessError(error);
  }
);
///////////////////////////////
// If success -> return { isSucess : true, data: object}
// If fail -> return { isFailure : true, status: string, msg: string, code : int}
//////////////////////////////
const proccessResponse = (response) => {
  if (response?.status === 200) {
    return { isSuccess: true, data: response.data };
  } else {
    return {
      isFailure: true,
      status: response?.status,
      msg: response?.msg,
      code: response?.code,
    };
  }
};

///////////////////////////////
// If success -> return { isSucess : true, data: object}
// If fail -> return { isFailure : true, status: string, msg: string, code : int}
//////////////////////////////
const proccessError = (error) => {
  if (error.response) {
    //Request made and server responded with a status other
    // that falls out of the range 2.x.x
    console.log("ERROR IN RESPONSSE : ", error.toJSON());
    return {
      isError: true,
      msg: API_NOTIFICATION_MESSAGES.responseFailure,
      code: error.response.status,
    };
  } else if (error.request) {
    //Request made but no response was received
    console.log("ERROR IN REQUEST : ", error.toJSON());
    return {
      isError: true,
      msg: API_NOTIFICATION_MESSAGES.requestFailure,
      code: "",
    };
  } else {
    //Something happend in setting up request that tiggers an error
    console.log("ERROR IN NETWORK : ", error.toJSON());
    return {
      isError: true,
      msg: API_NOTIFICATION_MESSAGES.newtworkError,
      code: "",
    };
  }
};

const API = {};

for (const [key, value] of Object.entries(SERVICE_URLS)) {
  API[key] = (body, showUploadProgress, showDownloadProgress) =>
    axiosInstance({
      method: value.method,
      url: value.url,
      data: value.method === "DELETE" ? {} : body,
      responseType: value.responseType,
      headers: {
        authorization: getAccessTokens(),
      },
      TYPE: getType(value, body),
      onUploadProgress: function (progressEvent) {
        if (showUploadProgress) {
          let percentageCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          showUploadProgress(percentageCompleted);
        }
      },
      onDownloadProgress: function (progressEvent) {
        if (showDownloadProgress) {
          let percentageCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          showDownloadProgress(percentageCompleted);
        }
      },
    });
}

export { API };
