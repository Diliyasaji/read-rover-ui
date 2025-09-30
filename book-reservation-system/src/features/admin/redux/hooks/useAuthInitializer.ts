import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { clearUser, setUser } from "../slice/authSlice";
import { getAuth, signInWithCustomToken,signOut} from "firebase/auth";
import { Auth } from "../../../../shared/firebase/config";
import { store } from "../../../../redux/store";
const dispatch = useDispatch()
useEffect(() => {
    const token = localStorage.getItem("authToken");
    const userData = JSON.parse(localStorage.getItem("userData") || "{}");
    
    if (token && userData.email) {
        dispatch(setUser({ ...userData, token }));

        const auth = getAuth();
        signInWithCustomToken(auth, token).catch(err => {
            console.error("Firebase auto-login failed:", err);
            // Optionally clear localStorage on failure
        });
    }
}, [dispatch]);
export const logout = () => {
    signOut(Auth);                
    localStorage.removeItem("authToken");   
    localStorage.removeItem("userData");     
    store.dispatch(clearUser());
};
