import { axiosInstance } from "../../../service/interceptor/Interceptor";
import axios from "axios";
import { BookDetails, BookPage, UpdateBookRequest, UpdateBookResponse } from "../types/adminTypes";
const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

export const addBookByAdmin = async (bookData: any) => {
  const response = await axiosInstance.post("/Book", bookData);
  return response.data;
};
interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  category: string;
  isbn: string;
  coverImageUrl: string;
}

interface GetBooksResponse {
  isSuccess: boolean;
  message: string;
  data: {
    totalBooks: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
    books: Book[];
  };
}

export const getAllBooks = async (): Promise<Book[]> => {
  let page = 1;
  let allBooks: Book[] = [];
  let hasMore = true;

  while (hasMore) {
    const response = await axiosInstance.get("/Book/all", { params: { page } });
    const data = response.data;

    if (data?.data?.books?.length > 0) {
      allBooks = [...allBooks, ...data.data.books];
      page++;
      hasMore = page <= data.data.totalPages;
    } else {
      hasMore = false;
    }
  }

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


export async function getBookById(id: number) {
  const { data } = await axiosInstance.get<BookDetails>(`/Book/${id}`);
  return data;
}

export async function updateBookByAdmin(id: number, payload: UpdateBookRequest) {
  const res = await axiosInstance.put<UpdateBookResponse>(`/Book/${id}`, payload);
  console.log(res);
}
export async function getBooks(page = 1, size = 12) {
  const { data } = await axiosInstance.get<BookPage>(`/Book/all`, {
    params: { page, size },
  });
  return data;
}