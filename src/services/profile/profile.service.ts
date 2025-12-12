import axios from 'axios';
import {DeviceToken, MyProfile, ProfileUpdate} from './profile.types';

const PATH = '/api/me';

/**
 * Description
 * - this service contains all of `profile` end-points
 */
export const _ProfileService = {
  index: () => {
    return axios.get<MyProfile>(PATH);
  },
  update: (params: ProfileUpdate) => {
    return axios.put<any>(PATH, undefined, {params});
  },

  /**
   *
   * Description
   * - add device token to database to receive notification
   *
   */
  deviceToken: (params: DeviceToken) => {
    return axios.post<any>('/api/deviceToken', undefined, {params});
  },
};
