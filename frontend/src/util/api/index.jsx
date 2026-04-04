import axios from "axios";

// ========================
// BASE URL CONFIGURATION
// ========================
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8080";

// Create axios instance with base URL
const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
});

// Add JWT token interceptor (for Keycloak authentication)
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// ========================
// AUTH ENDPOINTS
// ========================
// NOTE: These are placeholders. Backend uses Keycloak OAuth2
// You need to configure Keycloak client or create a token endpoint
export const userLogin = async ({ phone, password }) => {
    // TODO: Implement Keycloak login or custom auth endpoint
    const url = `${API_BASE_URL}/auth/login`;
    const response = await axios.post(url, { phone, password });
    return response;
};

export const userRegister = async ({ phone, name, password, avatar }) => {
    // TODO: Implement Keycloak registration or custom auth endpoint
    const url = `${API_BASE_URL}/auth/register`;
    const response = await axios.post(url, { phone, name, password, avatar });
    return response;
};

export const userLoginByToken = async () => {
    // TODO: Implement Keycloak token validation
    const url = `${API_BASE_URL}/auth/token`;
    const response = await axios.post(url, {});
    return response;
};

export const userLogout = async () => {
    // TODO: Implement Keycloak logout
    const url = `${API_BASE_URL}/auth/logout`;
    const response = await axios.post(url, {});
    return response;
};

// ========================
// USER ENDPOINTS
// ========================
// Get current user profile
export const getMyProfile = async () => {
    const response = await api.get("/api/v1/user/me");
    return response;
};

// Get all users (except self)
export const getAllUsers = async () => {
    const response = await api.get("/api/v1/user");
    return response;
};

// Search users by keyword
export const searchUsers = async (keyword) => {
    const response = await api.get("/api/v1/user/search", {
        params: { keyword },
    });
    return response;
};

// Backward compatibility: Map old function to new endpoint
export const getFriendById = async ({ friendId }) => {
    // TODO: Check if backend needs a specific endpoint for this
    // For now, using getAllUsers and filtering
    const response = await api.get("/api/v1/user");
    return response;
};

export const getFriendReq = async ({ id }) => {
    // TODO: Implement friend request endpoint if needed by backend
    const response = await api.get("/api/v1/user");
    return response;
};

export const crudFriend = async ({ userId, friendId, state }) => {
    // TODO: Implement friend CRUD endpoint (add/remove/accept friend)
    const response = await api.post("/api/v1/user/friend", {
        userId,
        friendId,
        state,
    });
    return response;
};

export const getFriendByName = async ({ friendName, userId }) => {
    const response = await api.get("/api/v1/user/search", {
        params: { keyword: friendName },
    });
    return response;
};

export const createGroup = async ({ groupName, listMember, avatarGroup }) => {
    // TODO: Implement group creation endpoint
    const url = `${API_BASE_URL}/api/v1/group`;
    const response = await api.post(url, {
        groupName,
        listMember,
        avatarGroup,
    });
    return response;
};

export const getUserByPhone = async ({ phone, id }) => {
    const response = await api.get("/api/v1/user/search", {
        params: { keyword: phone },
    });
    return response;
};

export const getAllFriend = async ({ id }) => {
    // TODO: Implement get all friends endpoint
    const response = await api.get("/api/v1/user");
    return response;
};

export const getAllGroup = async ({ id }) => {
    // TODO: Implement get all groups endpoint
    const response = await api.get("/api/v1/user");
    return response;
};

export const getFriendRes = async ({ id }) => {
    // TODO: Implement friend response endpoint
    const response = await api.get("/api/v1/user");
    return response;
};

export const getGroupReq = async ({ userId }) => {
    // TODO: Implement group request endpoint
    const response = await api.get("/api/v1/user");
    return response;
};

// ========================
// CHAT ENDPOINTS
// ========================
// Get all chats
export const getAllConversation = async ({ id }) => {
    const response = await api.get("/api/v1/chat");
    return response;
};

// Get conversation with specific friend
export const getConversationByIdFriend = async ({ userId, friendId }) => {
    // Start or get existing chat with friend
    const response = await api.post(`/api/v1/chat/start/${friendId}`);
    return response;
};

// Delete conversation
export const delConversationById = async ({ idConversation }) => {
    // TODO: Check if backend supports delete chat
    const response = await api.delete(`/api/v1/chat/${idConversation}`);
    return response;
};

// ========================
// MESSAGE ENDPOINTS
// ========================
// Get messages by conversation
export const getMessageByConversation = async ({ idConversation }) => {
    const response = await api.get(`/api/v1/chat/${idConversation}/messages`);
    return response;
};
