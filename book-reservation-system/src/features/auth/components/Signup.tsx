import { Box, Typography, TextField, Button } from "@mui/material";
import "../../auth/pages/login/login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Auth } from "../../../shared/firebase/config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setAuthToken, signUpAdmin } from "../../../service/user.service";
import { useDispatch } from "react-redux";
import { AuthError } from "../../../features/auth/types/authTypes";
import { setUser } from "../../../features/auth/redux/slice/authSlice";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";

export const Signup = () => {
    const navigate = useNavigate();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const validateInputs = () => {
        if (!firstName.trim()) return "First name is required.";
        if (!lastName.trim()) return "Last name is required.";
        if (!email) return "Email is required.";
        if (email.length > 100) return "Email cannot exceed 100 characters.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
            return "Invalid email format.";
        if (!password) return "Password is required.";
        if (password.length < 6)
            return "Password must be at least 6 characters long.";
        return "";
    };

    const dispatch = useDispatch();

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        const validationError = validateInputs();
        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);
        try {
            const userCredential = await createUserWithEmailAndPassword(Auth, email, password);
            const token = await userCredential.user.getIdToken();
            setAuthToken(token);

            // Send additional user info to your backend
            const data = await signUpAdmin({ firstName, lastName, role: "user" });

            // ✅ Store data in localStorage
            localStorage.setItem("firstName", data.user.firstName);
            localStorage.setItem("lastName", data.user.lastName);
            localStorage.setItem("role", data.user.role);
            localStorage.setItem("authToken", token); // optional, if you use it

            // ✅ Store user in Redux
            dispatch(setUser({
                firstName: data.user.firstName,
                lastName: data.user.lastName,
                email: data.user.email,
                token,
                role: data.user.role || "user",
            }));

            navigate("/home");
        } catch (err: any) {
            const error = err as AuthError;
            console.log("error", err);
            if (error.code === "auth/email-already-in-use") {
                setError("This email is already registered.");
            } else if (error.code === "auth/invalid-email") {
                setError("Invalid email format.");
            } else if (error.code === "auth/weak-password") {
                setError("Password is too weak. Use a stronger one.");
            } else if (error.response?.data) {
                setError(error.response.data);
            } else {
                setError(error.message || "Signup failed. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };
    return (
        <Box display={"flex"} flexDirection={"row"}>
            <Box className="loginPage">
                <Box display={"flex"} flexDirection={"row"} marginBottom={2}>
                    <AutoStoriesIcon sx={{ fontSize: 60, mr: 1 }} />
                    <Typography className="loginTitle" variant="h3">
                        ReadRover
                    </Typography>
                </Box>
                <Box className="loginContainer">
                    <Typography variant="h5" className="formTitle">
                        Sign Up
                    </Typography>
                    <form className="loginForm" onSubmit={handleSignUp}>
                        <TextField label="First Name" variant="outlined" size="small" fullWidth margin="normal" value={firstName} onChange={(e) => setFirstName(e.target.value)}
                        />
                        <TextField label="Last Name" variant="outlined" size="small" fullWidth margin="normal" value={lastName} onChange={(e) => setLastName(e.target.value)}
                        />
                        <TextField label="Email" type="email" variant="outlined" size="small" fullWidth margin="normal" value={email} onChange={(e) => setEmail(e.target.value)}
                        />
                        <TextField label="Password" type="password" variant="outlined" size="small" fullWidth margin="normal" value={password} onChange={(e) => setPassword(e.target.value)}
                        />

                        {error && (
                            <Typography color="error" fontSize="12px" sx={{ mt: 1 }}>
                                {error}
                            </Typography>
                        )}

                        <Button sx={{ mt: 2, bgcolor: '#319795' }} variant="contained" color="primary" type="submit" disabled={loading}
                        >
                            {loading ? "Signing up..." : "Submit"}
                        </Button>
                        <Box display={'flex'} flexDirection={'row'} gap={1} marginTop={2}>
                            <Typography color="grey">
                                Already have an account?
                            </Typography>
                            <Typography className="loginButton" onClick={() => navigate("/login")}
                            >
                                Login
                            </Typography>
                        </Box>
                    </form>
                </Box>
            </Box >
            <Box className="imageContainer" ></Box>

        </Box >

    );
};

export default Signup;
