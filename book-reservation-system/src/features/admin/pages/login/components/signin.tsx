import { Box, Typography, TextField, Button } from "@mui/material";
import "../login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { setAuthToken, signinAdmin } from "../../../services/admin.service";
export const SignIn = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError("");
    
        try {
          if (!email || !password) {
            throw new Error("Please enter both email and password.");
          }
    
          const auth = getAuth();
          const userCredential = await signInWithEmailAndPassword(auth, email, password);
    
          const token = await userCredential.user.getIdToken();
          setAuthToken(token);
    
          const data = await signinAdmin();
          console.log("B response:", data);
    
          navigate("/dashboard");
        } catch (err: any) {
          console.log(err,"errorrr")
          if (err.code =="auth/invalid-credential") {
            setError("Either username or password is wrong");
          }
          else if (err.response?.data) {
            setError(err.response.data);
          } else {
            setError(err.message || "Login failed. Please try again.");
          }
        } finally {
          setLoading(false);
        }
      };
    return (
        <Box className="loginContainer">
            <Typography variant="h5" className="formTitle">Login</Typography>

            <form className="loginForm" onSubmit={handleLogin}>
                <TextField
                    label="Email"
                    type="email"
                    variant="outlined"
                    size="small"
                    fullWidth
                    margin="normal"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={!!error && error.toLowerCase().includes("email")}
                    helperText={error.toLowerCase().includes("email") ? error : ""}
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
                    error={!!error && error.toLowerCase().includes("password")}
                    helperText={error.toLowerCase().includes("password") ? error : ""}
                />

                {error && !error.toLowerCase().includes("email") && !error.toLowerCase().includes("password") && (
                    <Typography color="error" fontSize="12px" sx={{ mt: 1 }}>
                        {error}
                    </Typography>
                )}

                <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    className="loginButton"
                    disabled={loading}
                    sx={{ mt: 2 }}
                >
                    {loading ? "Loading..." : "Submit"}
                </Button>

                <Typography
                    fontSize="12px"
                    color="blue"
                    sx={{
                        cursor: "pointer",
                        textDecoration: "none",
                        "&:hover": { textDecoration: "underline" },
                        mt: 1,
                    }}
                    onClick={() => navigate("/signup")}
                >
                    Sign Up
                </Typography>
            </form>
        </Box>
    )
}

export default SignIn