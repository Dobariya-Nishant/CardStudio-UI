import axios from "axios";

export const networkRequest = async (
  method,
  url,
  body = {},
  headers = {},
  queryParams = {},
  urlParams = {},
  isAdmin = false
) => {
  try {
    const formData = new FormData();

    //debugger;
    for (const param in urlParams) {
      url = url.replace(`:${param}`, urlParams[param]);
    }

    if (method !== "GET" && method !== "HEAD" && !(body instanceof FormData)) {
      for (const key in body) {
        //debugger;
        if (Array.isArray(body[key])) {
          body[key].forEach((file) => {
            formData.append(key, file);
          });
        } else {
          formData.append(key, body[key]);
        }
      }
    }
    //debugger;
    const token = localStorage.getItem("token");

    if (!headers?.authorization && token) {
      headers.authorization = `Bearer ${token}`;
    }

    const config = {
      method: method,
      url,
      headers: headers,
      params: queryParams,
    };

    if (method !== "GET" && method !== "HEAD") {
      config.data = !(body instanceof FormData) ? formData : body;
      if (!config.headers) {
        config.headers = {};
      }
      config.headers["Content-Type"] = "multipart/form-data";
    }

    // debugger;
    axios.defaults.headers.common["x-api-key"] =
      "1df16c922b63fa7f88f7240fc673caedd32590006006726e1d4720addcf4f509";
    const response = await axios(config);

    return response.data;
  } catch (error) {
    // debugger;
    console.error("Error with network request:", error);

    // if (error.response && error.response.status === 401 && !isAdmin) {
    //   console.warn("Session expired. Redirecting to login...");
    //   localStorage.removeItem("token");
    //   window.location.href = "/login";
    // }
    throw error;
  }
};
