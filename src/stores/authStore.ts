import { create } from "zustand";
import type { User } from "../types";
import {
    setAuthToken,
    clearAuthToken,
    getAuthToken,
} from "../utils/axiosInstance";

interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    error: string | null;
    isAuthenticated: boolean;

    // Actions
    setUser: (user: User) => void;
    setToken: (token: string) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    login: (user: User, token: string) => void;
    logout: () => void;
    initializeAuth: () => void;
}

const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: null,
    isLoading: false,
    error: null,
    isAuthenticated: false,

    setUser: (user) => set({ user }),

    setToken: (token) => {
        setAuthToken(token);
        set({ token });
    },

    setLoading: (loading) => set({ isLoading: loading }),

    setError: (error) => set({ error }),

    login: (user, token) => {
        setAuthToken(token);
        set({
            user,
            token,
            isAuthenticated: true,
            error: null,
        });
    },

    logout: () => {
        clearAuthToken();
        set({
            user: null,
            token: null,
            isAuthenticated: false,
            error: null,
        });
    },

    initializeAuth: () => {
        const token = getAuthToken();
        const userStr = localStorage.getItem("user_data");

        if (token && userStr) {
            try {
                const user = JSON.parse(userStr);
                set({
                    token,
                    user,
                    isAuthenticated: true,
                });
            } catch (error) {
                clearAuthToken();
                set({
                    token: null,
                    user: null,
                    isAuthenticated: false,
                });
            }
        }
    },
}));

export default useAuthStore;
