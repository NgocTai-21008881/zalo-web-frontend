import React, { useEffect, useState } from "react";
import useAuthStore from "../stores/authStore";
import useChatStore from "../stores/chatStore";
import { getAllChats, getAllUsers } from "../apis";
import type { User } from "../types";

export const Dashboard: React.FC = () => {
    const user = useAuthStore((state) => state.user);
    const { chats, setChats } = useChatStore();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const chatsData = await getAllChats();
                const usersData = await getAllUsers();
                setChats(chatsData);
                setUsers(usersData);
            } catch (error) {
                console.error("Error loading data:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            loadData();
        }
    }, [user, setChats]);

    if (loading) {
        return <div style={{ padding: "20px" }}>Loading...</div>;
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1>Zalo Clone - Dashboard</h1>
            {user && (
                <div style={{ marginBottom: "20px" }}>
                    <h2>
                        Welcome, {user.firstName} {user.lastName}
                    </h2>
                    <p>Status: {user.online ? "🟢 Online" : "⚪ Offline"}</p>
                </div>
            )}

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "20px",
                }}
            >
                {/* Chats Section */}
                <div>
                    <h3>Chats ({chats.length})</h3>
                    {chats.length === 0 ? (
                        <p>No chats yet</p>
                    ) : (
                        <ul style={{ listStyle: "none", padding: 0 }}>
                            {chats.map((chat) => {
                                const otherUser =
                                    chat.user1.id === user?.id
                                        ? chat.user2
                                        : chat.user1;
                                return (
                                    <li
                                        key={chat.id}
                                        style={{
                                            padding: "10px",
                                            marginBottom: "10px",
                                            border: "1px solid #ddd",
                                            borderRadius: "4px",
                                            cursor: "pointer",
                                        }}
                                    >
                                        <strong>
                                            {otherUser.firstName}{" "}
                                            {otherUser.lastName}
                                        </strong>
                                        <br />
                                        <small>
                                            {otherUser.online
                                                ? "🟢 Online"
                                                : "⚪ Offline"}
                                        </small>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>

                {/* Users Section */}
                <div>
                    <h3>Users ({users.length})</h3>
                    {users.length === 0 ? (
                        <p>No users available</p>
                    ) : (
                        <ul
                            style={{
                                listStyle: "none",
                                padding: 0,
                                maxHeight: "400px",
                                overflowY: "auto",
                            }}
                        >
                            {users.map((u) => (
                                <li
                                    key={u.id}
                                    style={{
                                        padding: "10px",
                                        marginBottom: "10px",
                                        border: "1px solid #ddd",
                                        borderRadius: "4px",
                                        cursor: "pointer",
                                    }}
                                >
                                    <strong>
                                        {u.firstName} {u.lastName}
                                    </strong>
                                    <br />
                                    <small>{u.email}</small>
                                    <br />
                                    <small>
                                        {u.online ? "🟢 Online" : "⚪ Offline"}
                                    </small>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
};
