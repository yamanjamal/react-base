// import {useMeStore} from '@src/store/useMeStore';

import axios from 'axios';
import { authUtility } from 'utils/auth';
const { REACT_APP_API_URL } = process.env;


axios.defaults.baseURL = REACT_APP_API_URL;

axios.interceptors.request.use(
  async function (request) {
    // Do something before request is sent

    const token = await authUtility.getToken();
    if (token) {
      request.headers.Authorization = `Bearer ${token}`;
    }

    return request;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  },
);

axios.interceptors.response.use(
  function (response) {
    // Do something with response data

    return response;
  },
  function (error) {
    if (error?.response?.status === 401) {
      // useMeStore.setState({me: undefined});
      // authUtility.removeToken();
      // emitNavigate('/login');
      // Snackbar.show('You are not authorized', 'default');
    }

    return Promise.reject(error);
  },
);
