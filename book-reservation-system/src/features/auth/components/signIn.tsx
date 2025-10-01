import { Box, Typography, TextField, Button } from "@mui/material";
import "../pages/login/login.css"
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useDispatch } from "react-redux";
import { AuthError } from "../types/authTypes";
import { setAuthToken, signinAdmin } from "../../../service/user.service";
import { setUser } from "../redux/slice/AuthSlice";
export const SignIn = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");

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

      // get Firebase ID token
      const token = await userCredential.user.getIdToken();
      setAuthToken(token);

      const response = await signinAdmin();
      if (response.success) {
        dispatch(
          setUser({
            firstName: response.user.firstName,
            lastName: response.user.lastName,
            email: response.user.email,
            token,
            role:response.user.role,
          })
        );
        navigate("/dashboardAdmin");
      } else {
        setError(response.message || "Login failed.");
      }
    } catch (err: any) {
      if (err.code === "auth/invalid-credential") {
        setError("Either username or password is wrong");
      } else if (err.response?.data) {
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
        <TextField label="Email" type="email" variant="outlined" size="small" fullWidth margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} error={!!error && error.toLowerCase().includes("email")} helperText={error.toLowerCase().includes("email") ? error : ""}
        />
        <TextField label="Password" type="password" variant="outlined" size="small" fullWidth margin="normal" value={password} onChange={(e) => setPassword(e.target.value)}
          error={!!error && error.toLowerCase().includes("password")}
          helperText={error.toLowerCase().includes("password") ? error : ""}
        />

        {error && !error.toLowerCase().includes("email") && !error.toLowerCase().includes("password") && (
          <Typography color="error" fontSize="12px" sx={{ mt: 1 }}>
            {error}
          </Typography>
        )}

        <Button variant="contained" color="primary" type="submit" className="signupSubmitButton" disabled={loading} sx={{ mt: 2 }}
        >
          {loading ? "Loading..." : "Submit"}
        </Button>

        <Box display={'flex'} flexDirection={'row'} gap={3}>
          <Typography color="grey">
            Dont have an account?
          </Typography>
          <Typography className="loginButton" onClick={() => navigate("/signup")}
          >
            Create an account
          </Typography>
        </Box>
      </form>
    </Box>
  )
};

export default SignIn;
