import { useState } from "react";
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
import BrowseCatalog from "./components/BrowseCatalog";
import { BookCategory, HomePageProps } from "../../../types/adminTypes";

const HomePage: React.FC<HomePageProps> = ({ sidebarOpen, setSidebarOpen }) => {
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

  const handleFilterClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClosePopover = () => {
    setAnchorEl(null);
  };

  return (
    <Box className="homeContainerBox">
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <Box className="searchButton" sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <TextField
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onBlur={() => setFinalQuery(searchQuery.trim())}
          onKeyDown={(e) => e.key === "Enter" && setFinalQuery(searchQuery.trim())}
          placeholder="Search books, authors"
          variant="outlined"
          size="small"
          sx={{ width: "60%", backgroundColor: "white" }}
          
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
    </Box>
  );
};

export default HomePage;
