// User Type
export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    keycloakId: string;
    online: boolean;
    lastSeen: string;
    createdDate: string;
    lastModifiedDate: string;
}

// Chat Type
export const MessageState = {
    SENT: "SENT",
    DELIVERED: "DELIVERED",
    SEEN: "SEEN",
} as const;

export type MessageState = (typeof MessageState)[keyof typeof MessageState];

export const MessageType = {
    TEXT: "TEXT",
    IMAGE: "IMAGE",
    VIDEO: "VIDEO",
    FILE: "FILE",
} as const;

export type MessageType = (typeof MessageType)[keyof typeof MessageType];

export interface Message {
    id: string;
    content: string;
    state: MessageState;
    type: MessageType;
    chat: Chat;
    sender: User;
    createdDate: string;
    lastModifiedDate: string;
}

export interface Chat {
    id: string;
    user1: User;
    user2: User;
    createdDate: string;
    lastModifiedDate: string;
    messages?: Message[];
}

// Auth Type
export interface AuthResponse {
    accessToken: string;
    refreshToken?: string;
    user: User;
}

export interface PaginationParams {
    page?: number;
    size?: number;
}

export interface PaginationResponse<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
}
