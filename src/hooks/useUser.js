import { useContext } from "react";
import { AuthContext } from "../context/authContext";


export const useUser = () => {
    const {user, setUser} = useContext(AuthContext);
    const {email, role, id} = user;
 

    return { setUser, email, role, id };
}
