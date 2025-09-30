import { Box, Typography, TextField, Button } from "@mui/material";
import "../login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { setAuthToken, signinAdmin } from "../../../../../features/admin/services/adminService";
import { useDispatch } from "react-redux";
import { setUser } from "../../../../../features/admin/redux/slice/authSlice";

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
        setError("Email and password are required.");
        setLoading(false);
        return;
      }

      const auth = getAuth();
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      const token = await userCredential.user.getIdToken();
      setAuthToken(token);

      // Call your backend to fetch user details
      const data = await signinAdmin();

      const firstName = data.user.firstName;
      const lastName = data.user.lastName;

      // Save user into redux
      dispatch(
        setUser({
          firstName,
          lastName,
          email: data.user.email,
          token,
          role: data.user.role || "User", // default to user if role is missing
        })
      );

      console.log("User logged in:", data);

      navigate("/home");
    } catch (err: any) {
      console.log(err, "errorrr");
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

        {error &&
          !error.toLowerCase().includes("email") &&
          !error.toLowerCase().includes("password") && (
            <Typography color="error" fontSize="12px" sx={{ mt: 1 }}>
              {error}
            </Typography>
          )}

        <Button
          variant="contained"
          type="submit"
          className="loginButton"
          disabled={loading}
          sx={{ mt: 2, bgcolor: '#319795' }}
        >
          {loading ? "Loading..." : "Submit"}
        </Button>

        <Typography
          className="loginButton"
          onClick={() => navigate("/signup")}
        >
          Sign Up
        </Typography>
      </form>
    </Box>
  );
};

export default SignIn;
