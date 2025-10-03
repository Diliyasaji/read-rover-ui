import { Box, Typography } from "@mui/material";
import "./login.css";
import SignIn from "../../components/SignIn";
export const LoginPage = () => {
  return (
    <Box display={'flex'} flexDirection={'row'}>
      <SignIn />
    </Box>
  );

};

export default LoginPage;
