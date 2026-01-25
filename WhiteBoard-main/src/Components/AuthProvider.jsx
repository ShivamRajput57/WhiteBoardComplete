import AuthContext from "../Store/AuthContext";
import { useState, useEffect } from "react";

let AuthProvider = ({ children }) => {
    const [loggedUser, setLoggedUser] = useState(null);
    

    // Restore auth from localStorage on mount
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return !!localStorage.getItem("token");
    });

    const handleLogin = (user) => {
        setLoggedUser(user);
        setIsAuthenticated(true);
        // Store your actual token
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setLoggedUser(null);
        setIsAuthenticated(false);
    };

    let AuthValue = {
        loggedUser,
        login: handleLogin,
        logout: handleLogout,
        isAuthenticated,
    };

    return (
        <AuthContext.Provider value={AuthValue}>
            {children}
        </AuthContext.Provider>
    );
};
export default AuthProvider;
