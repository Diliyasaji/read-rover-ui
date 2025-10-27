import React from "react";
import { Box, Pagination } from "@mui/material";

interface Props {
  totalPages: number;
  page: number;
  setPage: (page: number) => void;
}

const BookPagination: React.FC<Props> = ({ totalPages, page, setPage }) => {
  if (totalPages <= 1) return null;

  return (
    <Box className="paginationContainer">
      <Pagination
        className="pagination"
        count={totalPages}
        page={page}
        onChange={(_, newPage) => setPage(newPage)}
        color="primary"
      />
    </Box>
  );
};

export default BookPagination;
