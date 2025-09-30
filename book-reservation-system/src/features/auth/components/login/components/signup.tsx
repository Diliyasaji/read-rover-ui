import { Box, Typography, TextField, Button } from "@mui/material";
import "../login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Auth } from "../../../../../shared/firebase/config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { signUpAdmin, setAuthToken } from "../../../../../features/admin/services/adminService";
import { useDispatch } from "react-redux";
import { setUser } from "../../../../../features/admin/redux/slice/authSlice";
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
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

            const data = await signUpAdmin(firstName, lastName);
            dispatch(setUser({
                firstName: data.user.firstName,
                lastName: data.user.lastName,
                email: data.user.email,
                token,
                role: data.user.role || "User", // default to user if role is missing
            }))

            navigate("/home");
        } catch (err: any) {
            console.log("error", err);
            setError(err.message || "Signup failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="mainBox">
            <Box className="loginPage">
                <Typography
                    variant="h3"
                    component="div"
                    className="loginTitle"
                    sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                    <AutoStoriesIcon sx={{ fontSize: 50, mr: 2 }} />
                    ReadRover
                </Typography>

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

                        <Button variant="contained" type="submit" className="loginButton" disabled={loading} sx={{ mt: 2, bgcolor: '#319795' }}
                        >
                            {loading ? "Signing up..." : "Submit"}
                        </Button>

                        <Typography className="loginButton" onClick={() => navigate("/login")}
                        >
                            Login
                        </Typography>

                    </form>
                </Box>


            </Box >
            <div className="imageContainer">

            </div>
        </div>
    );
};

export default Signup;
