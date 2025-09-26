import {Auth} from "./config"
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

export const SignUpUser = async (email: string, password: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(Auth, email, password);
    console.log("User signed up:", userCredential.user);
    return userCredential.user;
  } catch (error: any) {
    console.error("Error signing up:", error.message);
    throw error;
  }
};

export const loginUser = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(Auth, email, password);
    console.log("User logged in:", userCredential.user);
    return userCredential.user;
  } catch (error: any) {
    console.error("Error logging in:", error.message);
    throw error;
  }
};
export default loginUser