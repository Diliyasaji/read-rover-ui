import { Box} from "@mui/material";
import '../managebooks/ManageBooks.css';
import Navbar from "../../../../../components/layout/navbar/Navbar";
import BookCatalog from "./components/BookCatalog";

interface ManageBooksProps {
  sidebarOpen: boolean;
  drawerWidth: number;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const NAVBAR_HEIGHT = 64;

const ManageBooks: React.FC<ManageBooksProps> = ({ sidebarOpen, drawerWidth, setSidebarOpen }) => {
  const dynamicStyles = {
    paddingTop: `${NAVBAR_HEIGHT + 16}px`,
    marginLeft: sidebarOpen ? `${drawerWidth}px` : 0,
  };
  return (
    <>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <Box component="main" className={`managebooks-main ${sidebarOpen ? 'managebooks-main-open' : ''}`} style={dynamicStyles}>
       
        <BookCatalog />
      </Box>
    </>
  );
};

export default ManageBooks;
