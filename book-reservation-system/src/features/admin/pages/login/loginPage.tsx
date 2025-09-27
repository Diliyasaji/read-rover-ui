import { Box, Typography, TextField, Button } from "@mui/material";
import "./login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../../../../shared/firebase/firebaseAuth";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { setAuthToken, signinAdmin } from "../../services/admin.service";

export const LoginPage = () => {
  const navigate = useNavigate()
  const [loading,setLoading]=useState(false)
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // 1️⃣ Sign in with Firebase
      const auth = getAuth();
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      // 2️⃣ Get Firebase ID token
      const token = await userCredential.user.getIdToken();
      setAuthToken(token); // set token for Axios requests

      // 3️⃣ Call backend signin API
      const data = await signinAdmin();
      console.log("Backend response:", data);

      // 4️⃣ Navigate to dashboard
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data || err.message || "Login failed. Please try again.");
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
          Login
        </Typography>
        <form className="loginForm">
          <TextField label="Email" type="email" variant="outlined" size="small" fullWidth margin="normal" value={email} onChange={e =>setEmail(e.target.value)}
          />
          <TextField label="Password" type="password" variant="outlined" size="small" fullWidth margin="normal" value={password} onChange={e=>setPassword(e.target.value)}
          />
          <Button variant="contained" color="primary" type="submit" className="loginButton"
          onClick={(e)=>handleLogin(e as any)}
          >
            Submit
          </Button>
          <Typography
            fontSize="12px" color="blue"  sx={{
              cursor: "pointer",
              textDecoration: "none",
              "&:hover": {
                textDecoration: "underline",
              },
            }}
            onClick={() => navigate("/signup")} // Navigate on click
          >
            Sign Up
          </Typography>
        </form>
      </Box>
    </Box>
  );
};

export default LoginPage;
