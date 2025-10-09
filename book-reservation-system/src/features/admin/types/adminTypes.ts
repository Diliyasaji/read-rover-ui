export type ApiEnvelope<T> = {
  isSuccess: boolean;
  message: string;
  data: T | null;
  error?: unknown;
};

export type BookCard = {
  id: number;
  title: string;
  author: string;
  description: string;
  category: string;           // display name from API
  isbn: string;
  coverImageUrl?: string;
};

export type BookPage = {
  totalBooks: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  books: BookCard[];
};

export type UpdateBookRequest = {
  // IMPORTANT: your backend uses [JsonPropertyName("Isbn")] -> capital I
  Isbn: string;
  title: string;
  author: string;
  description: string;
  category: number;           // enum id (Fiction=1, etc)
  noOfCopies: number;         // kept for API shape (your service uses rows)
  addCopies?: number;
  removeCopies?: number;
  coverImageUrl?: string;
};

export type UpdateBookResponse = {
  id: number;
  isbn: string;
  title: string;
  author: string;
  description: string;
  category: string;           // display name
  coverImageUrl?: string;
  totalCopies: number;
};
