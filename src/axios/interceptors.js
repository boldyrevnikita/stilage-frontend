import { useToast } from 'vue-toastification';

const toast = useToast();

const requestSentInterceptor = (config) => {
  let token = localStorage.getItem('token');
  config.headers['Authorization'] = token ? `Bearer ${token}` : null;
  return config;
};

const requestErrorInterceptor = (error) => {
  console.error(error);
  toast.error(error.toString());
  return Promise.reject(error);
};

const responseDataInterceptor = (response) => {
  return response;
};

const responseErrorInterceptor = (error) => {
  if (error?.response) {
    const code = error.response.data?.[0]?.code || error.response.status;
    console.error(code);
    toast.error(error.message);
  } else {
    console.error(error.message);
    toast.error(error.message);
  }

  return Promise.reject(error);
};

export {
  requestSentInterceptor,
  requestErrorInterceptor,
  responseDataInterceptor,
  responseErrorInterceptor,
};

