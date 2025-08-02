import React, { createContext, useContext, useReducer, useEffect } from "react";

const AuthContext = createContext();

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
};

function authReducer(state, action) {
  switch (action.type) {
    case "LOGIN_START":
      return { ...state, isLoading: true, error: null };
    case "LOGIN_SUCCESS":
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    case "LOGIN_FAILURE":
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
      };
    case "REGISTER_START":
      return { ...state, isLoading: true, error: null };
    case "REGISTER_SUCCESS":
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    case "REGISTER_FAILURE":
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
      };
    case "LOGOUT":
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      };
    case "CLEAR_ERROR":
      return { ...state, error: null };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check for existing user on app load
  useEffect(() => {
    const savedUser = localStorage.getItem("authUser");
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        dispatch({ type: "LOGIN_SUCCESS", payload: user });
      } catch (error) {
        localStorage.removeItem("authUser");
      }
    } else {
      dispatch({ type: "LOGOUT" });
    }
  }, []);

  // Save user to localStorage when authenticated
  useEffect(() => {
    if (state.isAuthenticated && state.user) {
      localStorage.setItem("authUser", JSON.stringify(state.user));
    } else {
      localStorage.removeItem("authUser");
    }
  }, [state.isAuthenticated, state.user]);

  const login = async (email, password) => {
    dispatch({ type: "LOGIN_START" });

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mock user data - in real app, this would come from your backend
      const mockUsers = [
        {
          id: 1,
          email: "admin@roommate.com",
          password: "admin123",
          name: "Admin User",
          role: "admin",
        },
        {
          id: 2,
          email: "user@roommate.com",
          password: "user123",
          name: "Test User",
          role: "user",
        },
      ];

      const user = mockUsers.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        // Check if selected role matches user's actual role
        const selectedRole = localStorage.getItem("selectedRole");
        if (selectedRole && selectedRole !== user.role) {
          throw new Error(
            `This account is registered as a ${user.role}, not an ${selectedRole}. Please select the correct role.`
          );
        }

        const { password, ...userWithoutPassword } = user;
        dispatch({ type: "LOGIN_SUCCESS", payload: userWithoutPassword });
        return { success: true };
      } else {
        throw new Error("Invalid email or password");
      }
    } catch (error) {
      dispatch({ type: "LOGIN_FAILURE", payload: error.message });
      return { success: false, error: error.message };
    }
  };

  const register = async (name, email, password, confirmPassword) => {
    dispatch({ type: "REGISTER_START" });

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (password !== confirmPassword) {
        throw new Error("Passwords do not match");
      }

      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters long");
      }

      // Mock registration - in real app, this would create a new user in your backend
      const newUser = {
        id: Date.now(),
        name,
        email,
        role: "user",
      };

      dispatch({ type: "REGISTER_SUCCESS", payload: newUser });
      return { success: true };
    } catch (error) {
      dispatch({ type: "REGISTER_FAILURE", payload: error.message });
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    dispatch({ type: "LOGOUT" });
  };

  const clearError = () => {
    dispatch({ type: "CLEAR_ERROR" });
  };

  const value = {
    ...state,
    login,
    register,
    logout,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
