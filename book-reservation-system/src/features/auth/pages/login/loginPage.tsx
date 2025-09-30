import { Box, Typography } from "@mui/material";
import "./login.css";
import SignIn from "./components/signIn";

export const LoginPage = () => {
  return (
    <Box display={'flex'} flexDirection={'row'}>
      <SignIn />
      <Box className="imageContainer" ></Box>
    </Box>
  );

};

export default LoginPage;
