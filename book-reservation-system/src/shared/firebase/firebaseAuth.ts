import { Auth } from "./config";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

export const SignUpUser = async (email: string, password: string) => {
  // Check null/undefined and type
  if (email == null || password == null || typeof email !== "string" || typeof password !== "string") {
    throw new Error("Invalid input");
  }

  // Now safe to call trim
  if (!email.trim() || !password.trim()) {
    throw new Error("Missing credentials");
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(Auth, email, password);
    console.log("User signed up:", userCredential.user);
    return userCredential.user;
  } catch (error: any) {
    console.error("Error signing up:", error.message);
    throw new Error(error?.message || "Unknown Error");
  }
};


export const loginUser = async (email: string, password: string) => {
  if (email == null || password == null) {
    throw new Error("Invalid input");
  }
  if (!email.trim() || !password.trim()) {
    throw new Error("Missing credentials");
  }

  try {
    const userCredential = await signInWithEmailAndPassword(Auth, email, password);
    console.log("User logged in:", userCredential.user);
    return userCredential.user;
  } catch (error: any) {
    console.error("Error logging in:", error.message);
    // Firebase may throw plain objects or Error instances
    throw new Error(error?.message || "Unknown Error");
  }
};

export default loginUser;
