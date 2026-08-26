import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_USERS } from '../data/seedData';
import { apiClient } from '../services/api';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('gap_system_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [users, setUsers] = useState(INITIAL_USERS);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Attempt to load users from backend or fallback to initial
    apiClient
      .getAllUsers()
      .then((data) => {
        if (data && data.users && data.users.length > 0) {
          setUsers(data.users);
          // If logged in user exists, update their record from latest users
          setUser((prev) => {
            if (!prev) return null;
            const updated = data.users.find((u) => u.id === prev.id);
            return updated || prev;
          });
        }
      })
      .catch((err) => {
        console.warn('Using local seed users fallback:', err);
      });
  }, []);

  const switchUser = (userId) => {
    const selected = users.find((u) => u.id === userId);
    if (selected) {
      setUser(selected);
      localStorage.setItem('gap_system_user', JSON.stringify(selected));
    }
  };

  const switchRole = (newRole) => {
    if (!user) return;
    const targetUser = {
      ...user,
      role: newRole,
    };
    setUser(targetUser);
    localStorage.setItem('gap_system_user', JSON.stringify(targetUser));
  };

  const login = async (email, rolePreference = 'STUDENT') => {
    setIsLoading(true);
    try {
      let loggedUser = null;
      try {
        const res = await apiClient.login(email, rolePreference);
        if (res && res.user && res.user.email.toLowerCase() === email.toLowerCase()) {
          loggedUser = res.user;
        }
      } catch (err) {
        console.warn('API login failed, checking local users fallback');
      }

      if (!loggedUser) {
        const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (found) {
          loggedUser = found;
        } else {
          // Dynamically format user name from entered email (e.g. gokul.al23@bitsathy.ac.in -> Gokul Al23)
          const username = email.split('@')[0];
          const formattedName = username
            .replace(/[._]/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());
          const rand_num = Math.floor(1000 + Math.random() * 9000);

          loggedUser = {
            id: `user_${Date.now()}`,
            name: formattedName || 'Logged In User',
            email: email,
            role: rolePreference || 'STUDENT',
            department: 'Computer Science & Engineering',
            year: 3,
            semester: 5,
            studentId: rolePreference === 'ADMIN' ? `FAC-${rand_num}` : `STU-${rand_num}`,
          };
          setUsers((prev) => [loggedUser, ...prev]);
        }
      }

      setUser(loggedUser);
      localStorage.setItem('gap_system_user', JSON.stringify(loggedUser));
      return loggedUser;
    } catch (err) {
      console.error(err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const loginAsDemoUser = (userId) => {
    const target = users.find((u) => u.id === userId) || users[0];
    setUser(target);
    localStorage.setItem('gap_system_user', JSON.stringify(target));
    return target;
  };

  const register = async (userData) => {
    setIsLoading(true);
    try {
      let registeredUser = null;
      try {
        const res = await apiClient.register(userData);
        if (res && res.user) {
          registeredUser = res.user;
        }
      } catch (err) {
        console.warn('API register failed, creating local session');
      }

      if (!registeredUser) {
        const rand_num = Math.floor(1000 + Math.random() * 9000);
        const role = userData.role === 'ADMIN' ? 'ADMIN' : 'STUDENT';
        registeredUser = {
          id: `user_${Date.now()}`,
          name: userData.name || 'New User',
          email: userData.email || `user_${Date.now()}@university.edu`,
          role: role,
          department: userData.department || 'Computer Science & Engineering',
          year: Number(userData.year || 3),
          semester: Number(userData.semester || 5),
          studentId: role === 'ADMIN' ? `FAC-${rand_num}` : `STU-${rand_num}`,
        };
      }

      setUser(registeredUser);
      setUsers((prev) => [registeredUser, ...prev]);
      localStorage.setItem('gap_system_user', JSON.stringify(registeredUser));
      return registeredUser;
    } catch (err) {
      console.error(err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('gap_system_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || 'STUDENT',
        users,
        isLoading,
        switchUser,
        switchRole,
        login,
        loginAsDemoUser,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
