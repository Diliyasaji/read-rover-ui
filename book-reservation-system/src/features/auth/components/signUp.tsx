import { Box, Typography, TextField, Button } from "@mui/material";
import "../../auth/pages/login/LoginPage.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Auth } from "../../../shared/firebase/config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useDispatch } from "react-redux";
import { AuthError } from "../types/authTypes";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import { signUpAdmin } from "../services/authService";
import { setUser } from "../redux/slice/authSlice";
import { validateUserInputs } from "../services/utils/auth.utils";
import { setAuthToken } from "../../../service/interceptor/Interceptor";

export const Signup = () => {
    const navigate = useNavigate();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | string[]>("");
    const [firstNameError, setFirstNameError] = useState("");
    const [lastNameError, setLastNameError] = useState("");

    const dispatch = useDispatch();

    const handleFirstNameChange = (value: string) => {
        if (value.length > 50) {
            setFirstNameError("First name cannot exceed 50 characters.");
            return; 
        } else {
            setFirstNameError("");
            setFirstName(value);
        }
    };
    const handleLastNameChange = (value: string) => {
        if (value.length > 50) {
            setLastNameError("Last name cannot exceed 50 characters.");
            return;
        } else {
            setLastNameError("");
            setLastName(value);
        }
    };

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        const errors = validateUserInputs(firstName, lastName, email, password);
        if (errors.length > 0) {
            setError(errors.join(" "));
            return;
        }

        setLoading(true);
        try {
            const userCredential = await createUserWithEmailAndPassword(Auth, email, password);
            const token = await userCredential.user.getIdToken();
            setAuthToken(token);
            const role = "User";
            const data = await signUpAdmin({ firstName, lastName, role });

            dispatch(setUser({
                firstName: data.user.firstName,
                lastName: data.user.lastName,
                email: data.user.email,
                token,
                role: data.user.role,
                id: data.user.id,
            }));

            navigate("/home");
        } catch (err: any) {
            const authError = err as AuthError;
            if (authError.code === "auth/email-already-in-use") {
                setError("This email is already registered.");
            } else if (authError.code === "auth/invalid-email") {
                setError("Invalid email format.");
            } else if (authError.code === "auth/weak-password") {
                setError("Password is too weak. Use a stronger one.");
            } else if (authError.response?.data) {
                setError(authError.response.data);
            } else {
                setError(authError.message || "Signup failed. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box className='signupContainer'>
            <Box className="loginPage">
                <Box className='signupTitleBox'>
                    <AutoStoriesIcon className="icon" sx={{ fontSize: 60 }} />
                    <Typography className="loginTitle fonttitle" variant="h3">
                        ReadRover
                    </Typography>
                </Box>
                <Box className="loginContainer" >
                    <Typography variant="h5" className="formTitle">
                        Signup
                    </Typography>
                    <form className="loginForm" onSubmit={handleSignUp}>
                        <TextField
                            label="First Name"
                            variant="outlined"
                            size="small"
                            fullWidth
                            margin="normal"
                            value={firstName}
                            onChange={(e) => handleFirstNameChange(e.target.value)}
                            error={!!firstNameError}
                            helperText={firstNameError}
                            inputProps={{ maxLength: 50 }}
                        />
                        <TextField
                            label="Last Name"
                            variant="outlined"
                            size="small"
                            fullWidth
                            margin="normal"
                            value={lastName}
                            onChange={(e) => handleLastNameChange(e.target.value)}
                            error={!!lastNameError}
                            helperText={lastNameError}
                            inputProps={{ maxLength: 50 }}
                        />
                        <TextField
                            label="Email"
                            type="email"
                            variant="outlined"
                            size="small"
                            fullWidth
                            margin="normal"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <TextField
                            label="Password"
                            type="password"
                            variant="outlined"
                            size="small"
                            fullWidth
                            margin="normal"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        {error && (
                            <Typography color="error" fontSize="12px" sx={{ mt: 1 }}>
                                {Array.isArray(error) ? error.join(" ") : error}
                            </Typography>
                        )}

                        <Button
                            sx={{ mt: 2 }}
                            variant="contained"
                            color="primary"
                            type="submit"
                            disabled={
                                loading ||
                                !firstName.trim() ||
                                !lastName.trim() ||
                                !email.trim() ||
                                !password.trim()
                            }
                        >
                            {loading ? "Signing up..." : "Submit"}
                        </Button>

                        <Box className='loginBtnContainer'>
                            <Typography color="grey">Already have an account?</Typography>
                            <Typography
                                className="loginButton"
                                onClick={() => navigate("/login")}
                            >
                                Login
                            </Typography>
                        </Box>
                    </form>
                </Box>
            </Box>
        </Box>
    );
};

export default Signup;
