import React from "react";
import Navbar from "../../../../../components/layout/navbar/Navbar";
import BrowseCatalog from "./components/BrowseCatalog";

interface HomeProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Home: React.FC<HomeProps> = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <BrowseCatalog sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
    </>
  );
};

export default Home;