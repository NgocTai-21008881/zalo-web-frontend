// API Configuration
export const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";
export const API_VERSION = "v1";
export const API_PREFIX = `/api/${API_VERSION}`;

// WebSocket Configuration
export const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:8080";
export const WS_ENDPOINT = "/ws";

// Storage Keys
export const STORAGE_KEYS = {
    TOKEN: "auth_token",
    USER: "user_data",
    REFRESH_TOKEN: "refresh_token",
};

// API Endpoints
export const API_ENDPOINTS = {
    // User
    USER: `${API_PREFIX}/user`,
    USER_ME: `${API_PREFIX}/user/me`,
    USER_SEARCH: `${API_PREFIX}/user/search`,

    // Chat
    CHAT: `${API_PREFIX}/chat`,
    CHAT_DETAIL: (chatId: string) => `${API_PREFIX}/chat/${chatId}`,
    CHAT_START: (userId: string) => `${API_PREFIX}/chat/start/${userId}`,
    CHAT_MESSAGES: (chatId: string) => `${API_PREFIX}/chat/${chatId}/messages`,
    CHAT_READ: (chatId: string) => `${API_PREFIX}/chat/${chatId}/read`,

    // Message
    MESSAGE: `${API_PREFIX}/message`,
    MESSAGE_UPLOAD: (chatId: string) =>
        `${API_PREFIX}/message/upload-media/${chatId}`,
    MESSAGE_SEEN: (chatId: string) => `${API_PREFIX}/message/seen/${chatId}`,
    MESSAGE_LIST: (chatId: string) => `${API_PREFIX}/message/chat/${chatId}`,
    MESSAGE_MEDIA: (filename: string) =>
        `${API_PREFIX}/message/media/${filename}`,
};

// HTTP Status Codes
export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_SERVER_ERROR: 500,
};
