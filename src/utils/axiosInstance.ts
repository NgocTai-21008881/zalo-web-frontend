import axios from "axios";
import type { AxiosInstance } from "axios";
import { API_BASE_URL, HTTP_STATUS } from "../constants/config";
import Cookie from "js-cookie";

const TOKEN_COOKIE_KEY = "auth_token";

const axiosInstance: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request Interceptor - Add Authorization Token
axiosInstance.interceptors.request.use(
    (config) => {
        const token =
            Cookie.get(TOKEN_COOKIE_KEY) || localStorage.getItem("auth_token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    },
);

// Response Interceptor - Handle Errors & Token Refresh
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const { response } = error;

        // Handle 401 Unauthorized
        if (response?.status === HTTP_STATUS.UNAUTHORIZED) {
            // Clear tokens
            Cookie.remove(TOKEN_COOKIE_KEY);
            localStorage.removeItem("auth_token");
            localStorage.removeItem("user_data");

            // Redirect to login
            window.location.href = "/login";
        }

        // Handle 403 Forbidden
        if (response?.status === HTTP_STATUS.FORBIDDEN) {
            console.error("Access Forbidden");
        }

        // Handle 500 Internal Server Error
        if (response?.status === HTTP_STATUS.INTERNAL_SERVER_ERROR) {
            console.error("Server Error");
        }

        return Promise.reject(error);
    },
);

// Export configured axios instance
export default axiosInstance;

// Helper functions
export const setAuthToken = (token: string) => {
    Cookie.set(TOKEN_COOKIE_KEY, token, { expires: 7 });
    localStorage.setItem("auth_token", token);
};

export const clearAuthToken = () => {
    Cookie.remove(TOKEN_COOKIE_KEY);
    localStorage.removeItem("auth_token");
};

export const getAuthToken = () => {
    return Cookie.get(TOKEN_COOKIE_KEY) || localStorage.getItem("auth_token");
};
