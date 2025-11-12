import { useState, useEffect } from "react";
import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import Navbar from "../../../../../components/layout/navbar/Navbar";
import FilterPopover from "./components/FilterPopover";
import "./Home.css";
import { BookCategory, HomePageProps } from "../../../types/adminTypes";
import BrowseCatalog from "./components/BrowseCatalog";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../redux/store";
import { getSidebarWidth } from "../../../../../Global.Helper";
import ChatBot from "../../../../../components/chatbot/ChatBot";

const HomePage: React.FC<HomePageProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [searchQuery, setSearchQuery] = useState("");
  const [finalQuery, setFinalQuery] = useState("");
  const [filters, setFilters] = useState<{
    authors: boolean;
    category: BookCategory | null;
  }>({
    authors: false,
    category: null,
  });

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  const handleFilterClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClosePopover = () => {
    setAnchorEl(null);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <Box className={`homeContainerBox ${user.role === "Admin" && isMobile ? 'marginAdminMobile' : 'marginUserMobile'}`} >
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <Box
        className={`searchButton ${
          user.role === "Admin" && !isMobile
            ? "adminSidebarOpen"
            : ""
        }`}
        style={{
          marginLeft:
            user.role === "Admin" && !isMobile
              ? `${getSidebarWidth(sidebarOpen)}px`
              : "0px",
        }}
      >
        <TextField
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onBlur={() => setFinalQuery(searchQuery.trim())}
          onKeyDown={(e) => e.key === "Enter" && setFinalQuery(searchQuery.trim())}
          placeholder={
            filters.authors
              ? "Search books by author..."
              : "Search books by title..."
          }
          variant="outlined"
          size="small"
          className="searchField"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setFinalQuery(searchQuery.trim())}>
                  <SearchIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <IconButton onClick={handleFilterClick} color="primary">
          <FilterListIcon />
        </IconButton>

        <FilterPopover
          anchorEl={anchorEl}
          onClose={handleClosePopover}
          filters={filters}
          setFilters={setFilters}
        />
      </Box>


      <BrowseCatalog
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        searchQuery={finalQuery}
        filters={filters}
      />
      <ChatBot />
    </Box>
  );
};

export default HomePage;
