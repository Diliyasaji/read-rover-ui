import { Box, Typography, TextField, Button } from "@mui/material";
import "../login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
// import { SignUpUser } from "../../../../../shared/firebase/firebaseAuth";
import { Auth } from "../../../../../shared/firebase/config";
import { createUserWithEmailAndPassword } from "firebase/auth";
export const LoginPage = () => {
    const navigate = useNavigate()
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError(""); // reset error before login

        try {
            const user = await createUserWithEmailAndPassword(Auth, email, password);// call Firebase login
            console.log     
            console.log("User logged in:", user);
            navigate("/dashboard"); // navigate on success
        } catch (err: any) {
            setError(err.message || "Login failed. Please try again."); // show error to user
        } finally {
            setLoading(false); // always reset loading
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
                    <Button variant="contained" color="primary" type="button" className="loginButton" onClick={(e)=>handleSignIn(e as any)}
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

export default LoginPage;
