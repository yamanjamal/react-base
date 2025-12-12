import {User} from '../auth/auth.types';

export interface MyProfile {
  data: User;
}

export interface DeviceToken {
  token: string;
  device: string;
}

export type ProfileUpdate = Partial<{
  name: string;
  last_name: string;
  username: string;
  phone: string;
  email: string;
}>;
