import axiosInstance from "../utils/axiosInstance";
import { API_ENDPOINTS } from "../constants/config";
import type { Message } from "../types";

/**
 * Send text message
 */
export const sendMessage = async (chatId: string, content: string) => {
    const response = await axiosInstance.post<Message>(API_ENDPOINTS.MESSAGE, {
        content,
        chatId,
    });
    return response.data;
};

/**
 * Upload media (image/video)
 */
export const uploadMedia = async (chatId: string, file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await axiosInstance.post<Message>(
        API_ENDPOINTS.MESSAGE_UPLOAD(chatId),
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        },
    );
    return response.data;
};

/**
 * Mark message as seen
 */
export const markMessagesAsSeen = async (chatId: string) => {
    const response = await axiosInstance.patch(
        API_ENDPOINTS.MESSAGE_SEEN(chatId),
    );
    return response.data;
};

/**
 * Get media file URL
 */
export const getMediaUrl = (filename: string) => {
    return `${axiosInstance.defaults.baseURL}${API_ENDPOINTS.MESSAGE_MEDIA(filename)}`;
};
