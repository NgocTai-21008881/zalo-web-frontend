import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../stores/authStore";

export const Login: React.FC = () => {
    const navigate = useNavigate();
    const { setToken, setUser } = useAuthStore();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            // This is a placeholder - connect to your authentication service
            // For now, we'll simulate a login
            if (!email || !password) {
                throw new Error("Email and password are required");
            }

            // Mock user data - replace with actual API call
            const mockUser = {
                id: "1",
                firstName: "John",
                lastName: "Doe",
                email,
                keycloakId: "keycloak-id",
                online: true,
                lastSeen: new Date().toISOString(),
                createdDate: new Date().toISOString(),
                lastModifiedDate: new Date().toISOString(),
            };

            const mockToken = "mock-jwt-token";

            setToken(mockToken);
            setUser(mockUser);
            localStorage.setItem("user_data", JSON.stringify(mockUser));

            navigate("/dashboard");
        } catch (err: any) {
            setError(err.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            style={{ maxWidth: "400px", margin: "100px auto", padding: "20px" }}
        >
            <h1>Login</h1>
            <form onSubmit={handleLogin}>
                <div style={{ marginBottom: "15px" }}>
                    <label>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{
                            width: "100%",
                            padding: "8px",
                            marginTop: "5px",
                        }}
                        disabled={loading}
                    />
                </div>
                <div style={{ marginBottom: "15px" }}>
                    <label>Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{
                            width: "100%",
                            padding: "8px",
                            marginTop: "5px",
                        }}
                        disabled={loading}
                    />
                </div>
                {error && <p style={{ color: "red" }}>{error}</p>}
                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "10px",
                        backgroundColor: "#007bff",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                    }}
                    disabled={loading}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
};
