import { Box, Typography } from "@mui/material";
import "./login.css";
import SignIn from "./components/signin";
import AutoStoriesIcon from '@mui/icons-material/AutoStories';

export const LoginPage = () => {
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

        <SignIn />
      </Box>
      <div className="imageContainer">

      </div>
    </div>


  );
};

export default LoginPage;
