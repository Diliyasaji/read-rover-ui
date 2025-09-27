import { Box, Typography, TextField, Button } from "@mui/material";
import "../login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Auth } from "../../../../../shared/firebase/config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { signUpAdmin,setAuthToken } from "../../../services/admin.service";
export const Signup = () => {
    const navigate = useNavigate()
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            // 1️⃣ Create user in Firebase
            const userCredential = await createUserWithEmailAndPassword(Auth, email, password);

            // 2️⃣ Get Firebase ID token
            const token = await userCredential.user.getIdToken();
            setAuthToken(token); // set token for API calls

            // 3️⃣ Call backend signup API
            const data = await signUpAdmin(firstName, lastName);
            console.log("Backend response:", data);

            navigate("/dashboard");
        } catch (err: any) {
            setError(err.response?.data || err.message || "Signup failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box className="loginPage">
            {/* Title */}
            <Typography className="loginTitle" variant="h3">
                Read Rover
            </Typography>

            {/* Login Form Container */}
            <Box className="loginContainer">
                <Typography variant="h5" className="formTitle">
                    Sign Up
                </Typography>
                <form className="loginForm">
                    <TextField label="First Name" variant="outlined" size="small" fullWidth margin="normal" value={firstName} onChange={e => setFirstName(e.target.value)}
                    />
                    <TextField label="Last Name" variant="outlined" size="small" fullWidth margin="normal" value={lastName} onChange={e => setLastName(e.target.value)}
                    />
                    <TextField label="Email" type="email" variant="outlined" size="small" fullWidth margin="normal" value={email} onChange={e => setEmail(e.target.value)}
                    />
                    <TextField label="Password" type="password" variant="outlined" size="small" fullWidth margin="normal" value={password} onChange={e => setPassword(e.target.value)}
                    />
                    <Button variant="contained" color="primary" type="button" className="loginButton" onClick={(e) => handleSignUp(e as any)}
                    >
                        Submit
                    </Button>
                    <Typography fontSize={'12px'} color="blue" sx={{
                        cursor: "pointer",
                        textDecoration: "none",
                        "&:hover": {
                            textDecoration: "underline",
                        },
                    }}
                        onClick={() => navigate("/")}
                    >
                        Login
                    </Typography>
                </form>
            </Box>
        </Box>
    );
};

export default Signup;
