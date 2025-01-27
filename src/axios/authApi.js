import axios from 'axios';

import {
  requestErrorInterceptor,
  responseDataInterceptor,
  responseErrorInterceptor,
} from './interceptors';

const authApi = axios.create();

authApi.defaults.baseURL = import.meta.env.VITE_BASE_URL + '/api/auth';

authApi.interceptors.request.use(
  config => config,
  error => requestErrorInterceptor(error),
);

authApi.interceptors.response.use(
  response => responseDataInterceptor(response),
  error => responseErrorInterceptor(error),
);

export default authApi;
