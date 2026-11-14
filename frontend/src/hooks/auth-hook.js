import { useState, useCallback, useEffect } from 'react';

let logoutTimer;

export const useAuth = () => {
  // Read initial session from localStorage synchronously to avoid flicker
  const getInitialUser = () => {
    try {
      const stored = localStorage.getItem('userData');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.token && new Date(parsed.expiration) > new Date()) {
          return parsed;
        }
      }
    } catch (e) {
      console.error("Auth storage read error", e);
    }
    return null;
  };

  const initial = getInitialUser();

  const [token, setToken] = useState(initial ? initial.token : null);
  const [userId, setUserId] = useState(initial ? initial.userId : null);
  const [userName, setUserName] = useState(initial ? initial.userName : null);
  const [userEmail, setUserEmail] = useState(initial ? initial.userEmail : null);
  const [userType, setUserType] = useState(initial ? initial.userType : null);
  const [tokenExpirationDate, setTokenExpirationDate] = useState(
    initial ? new Date(initial.expiration) : null
  );

  const login = useCallback((uid, tok, expirationDate, extraData = {}) => {
    setToken(tok);
    setUserId(uid);
    if (extraData.name || extraData.fullname) setUserName(extraData.name || extraData.fullname);
    if (extraData.email) setUserEmail(extraData.email);
    if (extraData.type) setUserType(extraData.type);

    const tokenExp =
      expirationDate || new Date(new Date().getTime() + 1000 * 60 * 60 * 24); // 24 hours
    setTokenExpirationDate(tokenExp);

    localStorage.setItem(
      'userData',
      JSON.stringify({
        userId: uid,
        token: tok,
        expiration: tokenExp.toISOString(),
        userName: extraData.name || extraData.fullname || (initial && initial.userName) || null,
        userEmail: extraData.email || (initial && initial.userEmail) || null,
        userType: extraData.type || (initial && initial.userType) || 'Food Donor'
      })
    );
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setTokenExpirationDate(null);
    setUserId(null);
    setUserName(null);
    setUserEmail(null);
    setUserType(null);
    localStorage.removeItem('userData');
  }, []);

  useEffect(() => {
    if (token && tokenExpirationDate) {
      const remainingTime = tokenExpirationDate.getTime() - new Date().getTime();
      logoutTimer = setTimeout(logout, Math.max(remainingTime, 0));
    } else {
      clearTimeout(logoutTimer);
    }
  }, [token, logout, tokenExpirationDate]);

  return { token, login, logout, userId, userName, userEmail, userType };
};
