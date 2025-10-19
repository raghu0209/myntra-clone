import { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  // initialize from localStorage when possible
  const getInitialUser = () => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) return JSON.parse(raw);
    } catch (e) {
      // ignore parse errors
    }
    return {
      name: "",
      email: "",
      mobile: "",
      orders: [],
      cart: [],
    };
  };

  const [user, setUser] = useState(getInitialUser);

  const login = (userData) => {
    const next = {
      name: userData.name || "",
      email: userData.email || "",
      mobile: userData.mobile || "",
      orders: userData.orders || [],
      cart: userData.cart || [],
    };
    console.log('UserProvider.login called with:', userData, '=> setting user:', next);
    setUser(next);
    try {
      localStorage.setItem('user', JSON.stringify(next));
    } catch (e) {
      // ignore storage errors
    }
  };

  const logout = () => {
    const empty = {
      name: "",
      email: "",
      mobile: "",
      orders: [],
      cart: [],
    };
    console.log('UserProvider.logout called - clearing user');
    setUser(empty);
    try {
      localStorage.removeItem('user');
    } catch (e) {
      // ignore
    }
  };

  // keep localStorage in sync if user changes elsewhere
  useEffect(() => {
    try {
      localStorage.setItem('user', JSON.stringify(user));
    } catch (e) {}
  }, [user]);

  const value = {
    user,
    login,
    setUser,
    logout,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;


