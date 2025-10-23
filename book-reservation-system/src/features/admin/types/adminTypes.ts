import { Dispatch, SetStateAction } from "react";
export const pageSize = 18;
export type AdminID = string;
export interface HomePageProps {
  sidebarOpen: boolean;
  setSidebarOpen: Dispatch<SetStateAction<boolean>>;
}
export interface AddBookDetails {
  bookTitle: string;
  bookDescription: string;
  bookAuthor: string;
  coverImageUrl: string | File;
  noOfCopies: number;
  isbnCode: string;
  category: BookCategory;
}

export interface BookSearchParams {
  keyword?: string;
  author?: string;
  category?: number;
  page?: number;
  size?: number;
}
export interface CatalogPaginationParams {
  page: number;
  size: number;
}
export enum BookCategory {
  Fiction = 1,
  NonFiction = 2,
  Science = 3,
  Technology = 4,
  History = 5,
  Biography = 6,
  Fantasy = 7,
  Mystery = 8,
  Other = 9,
}

export interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  category: BookCategory;
  coverImageUrl?: string;
  availableCount: number;
  isbn: string;
}
export interface BooksResponse {
  totalBooks: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  books: Book[];
}

export interface BrowseCatalogProps {
  sidebarOpen: boolean;
  setSidebarOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  searchQuery: string;
  filters: {
    authors: boolean;
    category: BookCategory | null;
  };
}

export const categoryToLabel: Record<BookCategory, string> = {
  [BookCategory.Fiction]: "Fiction",
  [BookCategory.NonFiction]: "Non-Fiction",
  [BookCategory.Science]: "Science",
  [BookCategory.Technology]: "Technology",
  [BookCategory.History]: "History",
  [BookCategory.Biography]: "Biography",
  [BookCategory.Fantasy]: "Fantasy",
  [BookCategory.Mystery]: "Mystery",
  [BookCategory.Other]: "Other",
};

export type BookDetails = {
  id: number;
  title: string;
  author: string;
  description?: string;
  category: string;
  isbn: string;
  coverImageUrl?: string;
};

export type UpdateBookRequest = {
  Isbn: string;
  title: string;
  author: string;
  description: string;
  category: number;
  coverImageUrl?: string;
};

export type UpdateBookResponse = {
  id: number;
  isbn: string;
  title: string;
  author: string;
  description: string;
  category: number;
  coverImageUrl?: string;
  books: Book[];
};

export type Severity = "success" | "error" | "info" | "warning";

export type BookPage = {
  category: BookCategory;
  coverImageUrl?: string;
  availableCount: number;
};

export const toCategoryId = (v: unknown): number => {
  const n = Number(v);
  return Number.isFinite(n) && n >= 1 && n <= 8 ? n : 1;
};
export interface AddCopiesRequest {
    addCopies: number;
}export interface AddBookCopiesResponse {
    bookId: number;
    addedCount: number;
    bookCopyIds: string[];
    message: string;
}
export interface DeleteCopiesRequest{
  bookCopyIds: string[];
}
export interface DeleteCopiesResponse{
  bookId: number;
  requested: number;
  deleted: number;
  notDeletedIds: string[];
}
export type BookAvailabilityItem = {
  id: number;
  bookId: number;
  bookCopyId: string;
  isAvailable: boolean;
  isDeleted: boolean;
  createdDate?: string;
};

export type GetCopiesResponse = {
  bookId: number;
  page: number;
  size: number;
  totalItems: number;
  items: BookAvailabilityItem[];
};
export enum ReservationStatus {
  Pending = 0,
  Approved = 1,
  Loaned = 2,
  Returned = 3,
}

export enum ReservationAction {
  Loan = "loan",
  Return = "return",
  Approve = "approve"
}
export interface ApiResponse<T> {
  data: T;
  message: string;
  isSuccess: boolean;
  error?: string;
}


export enum AvailabilityStatus {
    AlreadyReserved = "Already Reserved",
    NotAvailable = "Not Available",
    Reserve = "Reserve",
    Error = "Error fetching availability"
}

export type ConfirmKind = "add" | "cancel" | null;
export interface ReservationCardProps {
  reservationId: number;
  bookId: number;
  coverImage: string;
  username: string;
  bookName: string;
  bookCopyId?: string;
  isbn: string;
  createdDate: string;
  currentTab: number;
  beforeImage?: string;
  afterImage?: string;
  onApprove?: () => void;
  onLoaned?: () => void;
  onReturn?: () => void;
}
export interface Reservation {
  image: string;
  username: string;
  bookName: string;
  isbn: string;
  requestedDate: string;
  beforeImage?: string; 
  afterImage?: string;  
}

export interface ReservationListProps {
  currentTab: number; 
  message?: string;
}
export interface ChangeBookStatusRequest {
  reservationId: number;
  bookId: number;
}

export interface LoanBookStatusRequest {
  reservationId: number;
  bookId: number;
  beforeImageUrl?: File;
}

export interface CompletedBookStatusRequest {
  reservationId: number;
  bookId: number;
  afterImageUrl?: File;
}

export interface ReservationBase {
  id: number;
  userId: number;
  bookAvailabilityId: number;
  bookCopyId?: string;
  bookId: number;
  isbn?: string;
  bookTitle?: string;
  bookAuthor?: string;
  coverImage?: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  dueDate?: string | null;
}

export interface ReservationList extends ReservationBase {
  createdDate: string | number | Date;
  userFirstName?: string;
  userLastName?: string;
}

export interface ChangeStatusResponse extends ReservationBase {
  statusId: number;
  updatedBy?: string;
  createdBy?: string;
}
