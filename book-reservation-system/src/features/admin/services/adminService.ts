import { axiosInstance } from "../../../service/interceptor/Interceptor";
import axios from "axios";
const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

export const addBookByAdmin = async (bookData: any) => {
  const response = await axiosInstance.post("/Book", bookData);
  return response.data;
};
export const getAllBooks = async () => {
  let allBooks: any[] = [];
  let page = 1;
  let totalPages = 1;

  do {
    const response = await axiosInstance.get("/Book/GetAllBooks", {
      params: { page, size: 15 },
    });

    const data = response.data;
    allBooks = allBooks.concat(data.books);
    totalPages = data.totalPages;
    page++;
  } while (page <= totalPages);

  return allBooks;
};


export const keywordSearch = async (keyword: string, page = 1, size = 15) => {
  try {
    const response = await axiosInstance.get("/Book/search", {
      params: { keyword, page, size },
    });
    return response.data;
  } catch (error) {
    console.error("Error searching books:", error);
    throw error;
  }
};

export const fetchBookByISBNGoogleApi = async (isbn: string) => {
  try {
    const response = await axios.get(
      
      `https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}&key=${GOOGLE_API_KEY}`
    );

    if (response.data.totalItems === 0) {
      return null;
    }

    const book = response.data.items[0].volumeInfo;

    return {
      title: book.title || "",
      authors: book.authors || [],
      description: book.description || "",
      publishedDate: book.publishedDate || "",
      pageCount: book.pageCount || 0,
      categories: book.categories || [],
      thumbnail: book.imageLinks?.thumbnail || "",
      publisher: book.publisher || "",
    };
  } catch (error) {
    console.error("Error fetching book:", error);
    return null;
  }
};
