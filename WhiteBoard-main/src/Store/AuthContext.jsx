import { createContext } from "react";
let AuthContext = createContext({
    handleLogin: () => {},
    handleLogout: () => {},
    isAuthenticated: false,
    loggedUser: null
    
});
export default AuthContext;
