import { create } from "zustand";

// Define the shape of the store's state
interface AuthState {
  // State for Login Form
  email: string;
  password: string;
  isLoading: boolean;
  error: string | null;

  // Global Auth State
  token: string | null;

  // --- Actions ---

  // Actions for Login Form
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;

  // Actions for Global Auth
  /**
   * Sets the token in the store (e.g., after login).
   */
  setToken: (token: string) => void;
  /**
   * Clears the token from the store and localStorage.
   */
  logout: () => void;
  /**
   * Checks localStorage on app load to see if user is already logged in.
   */
  initializeAuth: () => void;
}

// Create the store
export const useAuthStore = create<AuthState>((set) => ({
  // Initial state
  email: "",
  password: "",
  isLoading: false,
  error: null,
  token: null, // Start as null

  // --- Actions for Login Form ---
  setEmail: (email) => set({ email }),
  setPassword: (password) => set({ password }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  // --- Actions for Global Auth ---
  setToken: (token) => set({ token }),

  logout: () => {
    localStorage.removeItem("authToken");
    set({ token: null });
  },

  initializeAuth: () => {
    const token = localStorage.getItem("authToken");
    if (token) {
      set({ token });
    }
  },
}));
