import { createContext } from 'react';

export const AuthContext = createContext({
  isLoggedIn: false,
  userId: null,
  token: null,
  userName: null,
  userEmail: null,
  userType: null,
  login: () => {},
  logout: () => {}
});
