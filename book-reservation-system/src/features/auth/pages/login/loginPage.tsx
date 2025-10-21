import { Box } from "@mui/material";
import "./LoginPage.css";
import SignIn from "../../components/signIn";
export const LoginPage = () => {
  return (
    <Box className='signupContainer'>
      <SignIn />
    </Box>
  );

};

export default LoginPage;
