import React from "react";
import { Link } from "react-router-dom";

export const NotFound: React.FC = () => {
    return (
        <div style={{ textAlign: "center", padding: "50px" }}>
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
            <Link to="/" style={{ color: "#007bff" }}>
                Go back home
            </Link>
        </div>
    );
};
