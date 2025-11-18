import { createContext, useState, useEffect } from "react";
import { decodeToken } from "../utils/decode";
import { node } from "prop-types";
import { initialStateUser } from "../constants/initialUser";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(initialStateUser);

  useEffect(() => {
    const jwtToken = localStorage.getItem("token");
    if (jwtToken) {
      const decodedToken = decodeToken(jwtToken);
      if (decodedToken && new Date(decodedToken.exp * 1000) > new Date()) {
        setUser({
          email: decodedToken.sub,
          id: decodedToken.idUser,
          role: decodedToken.role,         
        });
      } else {
        localStorage.removeItem("token");
        setUser(initialStateUser);
      }
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: node.isRequired,
};
