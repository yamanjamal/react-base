export interface User {
  id: string;
  username: string;
  email: string;
  image?: string;
  full_name: string;
}

export interface LoginRes {
  user: User;
  token: string;
}
