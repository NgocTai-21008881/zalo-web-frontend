import { create } from "zustand";
import type { Chat, Message } from "../types";

interface ChatState {
    chats: Chat[];
    currentChat: Chat | null;
    messages: Message[];
    isLoading: boolean;
    error: string | null;

    // Actions
    setChats: (chats: Chat[]) => void;
    setCurrentChat: (chat: Chat | null) => void;
    setMessages: (messages: Message[]) => void;
    addMessage: (message: Message) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    addChat: (chat: Chat) => void;
    removeChat: (chatId: string) => void;
}

const useChatStore = create<ChatState>((set) => ({
    chats: [],
    currentChat: null,
    messages: [],
    isLoading: false,
    error: null,

    setChats: (chats) => set({ chats }),

    setCurrentChat: (chat) => set({ currentChat: chat }),

    setMessages: (messages) => set({ messages }),

    addMessage: (message) =>
        set((state) => ({
            messages: [...state.messages, message],
        })),

    setLoading: (loading) => set({ isLoading: loading }),

    setError: (error) => set({ error }),

    addChat: (chat) =>
        set((state) => ({
            chats: [chat, ...state.chats.filter((c) => c.id !== chat.id)],
        })),

    removeChat: (chatId) =>
        set((state) => ({
            chats: state.chats.filter((c) => c.id !== chatId),
        })),
}));

export default useChatStore;
