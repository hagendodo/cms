import { create } from "zustand";

// Define the shape of the store's state
interface AuthState {
  email: string;
  password: string;
  isLoading: boolean;
  error: string | null;

  // Define the actions
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

// Create the store
export const useAuthStore = create<AuthState>((set) => ({
  // Initial state
  email: "",
  password: "",
  isLoading: false,
  error: null,

  // Action to update email
  setEmail: (email) => set({ email }),

  // Action to update password
  setPassword: (password) => set({ password }),

  // Action to set loading state
  setIsLoading: (isLoading) => set({ isLoading }),

  // Action to set error state
  setError: (error) => set({ error }),
}));
