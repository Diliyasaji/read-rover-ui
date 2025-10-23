// Reservation card props for UI
export interface ReservationCardProps {
  reservationId: number;
  bookId: number;
  coverImage: string;
  username: string;
  lastName: string;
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

// Base reservation structure returned from API
export interface ReservationBase {
  id: number;
  userId: number;
  bookAvailabilityId: number;
  bookCopyId?: string;
  bookId: number;
  isbn?: string;
  bookTitle?: string;
  bookAuthor?: string;
  coverImageUrl: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  dueDate?: string | null;
  username: string;
  createdDate: string;
}

// Extended reservation for listing with optional names
export interface ReservationList extends ReservationBase {
  userFirstName?: string;
  userLastName?: string;
}

// Frontend reservation format
export interface Reservation {
  reservationId?: number;
  id: number;
  createdDate: string | number | Date;
  bookCopyId?: string;
  bookTitle: string;
  userFirstName: string;
  userLastName: string;
  bookId: number;
  coverImage: string;
  username: string;
  bookName: string;
  isbn: string;
  requestedDate?: string;
  beforeImage?: string;
  afterImage?: string;
}

// Request filters for search API
export interface ReservationFilterRequest {
  status?: string;
  Username?: string;
  ISBN?: string;
  page?: number;
  size?: number;
  fromDate?: string;
  toDate?: string;
  sortOrder?: "newest" | "oldest";
}

// Reservation list props for component
export interface ReservationListProps {
  currentTab: number;
  message?: string;
  reservations: Reservation[];
  totalPages?: number;
  page?: number;
  onPageChange?: (newPage: number) => void;
}

// Status change interfaces
export interface ChangedBookStatusLoaned {
  reservationId: number;
  bookId: number;
}

export interface ChangedBookStatusReject {
  reservationId: number;
  bookId: number;
}

export interface ChangedBookStatusReturned {
  reservationId: number;
  bookId: number;
  beforeImageUrl?: File;
}

export interface ChangedBookStatusCompleted {
  reservationId: number;
  bookId: number;
  afterImageUrl?: File;
}

// API response for status change
export interface ChangeStatusResponse extends ReservationBase {
  statusId: number;
  updatedBy?: string;
  createdBy?: string;
}

// Enums for reservation status and actions
export enum ReservationStatus {
  Pending = 0,
  Approved = 1,
  Loaned = 2,
  Completed = 3,
}

export enum ReservationAction {
  Approve = "approve",
  Loan = "loan",
  Return = "return",
  Reject = "reject",
  Cancel = "cancel",
}

export enum PendingStatus {
  None = "none",
  Accepted = "accepted",
  Rejected = "rejected",
}

export enum ApprovedStatus {
  None = "none",
  Approved = "approved",
}
