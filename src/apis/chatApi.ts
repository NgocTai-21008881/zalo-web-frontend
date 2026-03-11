import axiosInstance from "../utils/axiosInstance";
import { API_ENDPOINTS } from "../constants/config";
import type { Chat, Message, PaginationParams } from "../types";

/**
 * Get all chats
 */
export const getAllChats = async () => {
    const response = await axiosInstance.get<Chat[]>(API_ENDPOINTS.CHAT);
    return response.data;
};

/**
 * Get chat by ID
 */
export const getChatById = async (chatId: string) => {
    const response = await axiosInstance.get<Chat>(
        API_ENDPOINTS.CHAT_DETAIL(chatId),
    );
    return response.data;
};

/**
 * Start or get chat with another user
 */
export const startChat = async (otherUserId: string) => {
    const response = await axiosInstance.post<Chat>(
        API_ENDPOINTS.CHAT_START(otherUserId),
    );
    return response.data;
};

/**
 * Get messages in a chat (paginated)
 */
export const getChatMessages = async (
    chatId: string,
    params?: PaginationParams,
) => {
    const response = await axiosInstance.get<Message[]>(
        API_ENDPOINTS.MESSAGE_LIST(chatId),
        {
            params,
        },
    );
    return response.data;
};

/**
 * Mark chat as read
 */
export const markChatAsRead = async (chatId: string) => {
    const response = await axiosInstance.post(API_ENDPOINTS.CHAT_READ(chatId));
    return response.data;
};
