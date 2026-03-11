import React from "react";

export const Home: React.FC = () => {
    return (
        <div style={{ padding: "20px" }}>
            <h1>Welcome to Zalo Clone</h1>
            <p>
                A real-time messaging application built with React and Spring
                Boot
            </p>
            <div style={{ marginTop: "20px" }}>
                <h2>Features:</h2>
                <ul>
                    <li>Real-time messaging with WebSocket</li>
                    <li>User search and friend list</li>
                    <li>Message status (sent, delivered, seen)</li>
                    <li>Media sharing (images, videos)</li>
                    <li>User online status</li>
                </ul>
            </div>
        </div>
    );
};
