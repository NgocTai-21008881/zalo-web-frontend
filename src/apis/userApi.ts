import axiosInstance from "../utils/axiosInstance";
import { API_ENDPOINTS } from "../constants/config";
import type { User } from "../types";

/**
 * Get all users except the current user
 */
export const getAllUsers = async () => {
    const response = await axiosInstance.get<User[]>(API_ENDPOINTS.USER);
    return response.data;
};

/**
 * Get current user profile
 */
export const getCurrentUser = async () => {
    const response = await axiosInstance.get<User>(API_ENDPOINTS.USER_ME);
    return response.data;
};

/**
 * Search users by keyword
 */
export const searchUsers = async (keyword: string) => {
    const response = await axiosInstance.get<User[]>(
        API_ENDPOINTS.USER_SEARCH,
        {
            params: { keyword },
        },
    );
    return response.data;
};
