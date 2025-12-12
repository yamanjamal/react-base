
export const authUtility = {
  storeToken: (token: string) => {
    try {
      localStorage.setItem('token', token);
    } catch (err) { }
  },

  removeToken: () => {
    try {
      localStorage.removeItem('token');
    } catch (err) { }
  },

  getToken: (): string | null => {
    try {
      const token = localStorage.getItem('token');
      return token;
    } catch (error) {
      return null;
    }
  },

  hasToken: () => {
    const hasToken = !!(authUtility.getToken());
    return hasToken;
  },
};
