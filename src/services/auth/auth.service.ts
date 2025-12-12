import { QueryFunctionContext } from '@tanstack/react-query';
import axios from 'axios';
import { authUtility } from 'utils/auth';
import { LoginRes } from './auth.types';

const PATH = '/api/auth';

/**
 * Description
 * - this service contains all of `auth`+`me` end-points
 * @deprecated this service is deprecated, please use the query service instead you'll find it in the same folder 
 */
export const _AuthService = {
  login: (params: any) => {
    return axios
      .post<LoginRes>(`${PATH}/token`, undefined, { params })
      .then(res => {
        authUtility.storeToken(res.data.token);
        return res;
      });
  },
  me: () => ({
    queryFn: <T = never>({ signal }: QueryFunctionContext<T[], any>) => axios.get(`${PATH}/me`, { signal }),
    queryKey: ['me']
  }),
  logout: () => {
    return axios.delete<unknown>(`${PATH}/token`).then(res => {
      authUtility.removeToken();
      return res;
    });
  },
};
