import { Box, Typography} from "@mui/material";
import "./login.css";
import SignIn from "../../components/signIn";

export const LoginPage = () => {
  return (
    <Box className="loginPage">
      <Typography className="loginTitle" variant="h3">ReadRover</Typography>
      <SignIn />
    </Box>
  );
};

export default LoginPage;
