
import React, { createContext, useContext, useState } from 'react';
import { currentEmployee } from '../mockData';

const UserContext = createContext();

export const useUser = () => {
  return useContext(UserContext);
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(currentEmployee);

  const updateUser = (newUser) => {
    setUser(newUser);
  };

  const value = {
    user,
    updateUser,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
