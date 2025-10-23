import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { BooksResponse } from "../../../../types/adminTypes";

export interface BookQueryParams {
  page: number;
  searchQuery?: string;
  authors?: boolean;
  category?: number | null;
}

interface BooksState {
  books: Record<string, BooksResponse>;
  loading: boolean;
  error: string | null;
}

const initialState: BooksState = {
  books: {},
  loading: false,
  error: null,
};

export const generatePageKey = (params: BookQueryParams) => {
  const { page, searchQuery = "", authors = false, category = null } = params;
  const hasSearch = searchQuery.trim() !== "" || authors || category !== null;
  if (hasSearch) {
    return null;
  }
  return `page-${page}`;
};

const bookSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    setBooksData: (
      state,
      action: PayloadAction<{ key: string; data: BooksResponse }>
    ) => {
      state.books[action.payload.key] = action.payload.data;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearCache: (state) => {
      state.books = {};
    },
  },
});

export const { setBooksData, setLoading, setError, clearCache } =
  bookSlice.actions;
export default bookSlice.reducer;