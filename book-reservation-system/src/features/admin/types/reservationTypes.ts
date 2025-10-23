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
  createdDate: string | number | Date;
  bookCopyId: string | undefined;
  bookTitle: string;
  userFirstName: string;
  id: number;
  bookId: number;
  coverImage: string;
  username: string;
  bookName: string;
  isbn: string;
  requestedDate: string;
  beforeImage?: string; 
  afterImage?: string; 
  reservationId?:number; 
}
export interface ReservationFilterRequest {
  status?: string;
  search?: string;
  sortBy?: string;
  sortDirection?: "asc" | "desc";
}

export interface ReservationListProps {
  currentTab: number; 
  message?: string;
  reservations: Reservation[];
  totalPages?: number;
  page?: number;
  onPageChange?: (newPage: number) => void;
}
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

export interface ReservationList extends ReservationBase {
  userFirstName?: string;
  userLastName?: string;
}

export interface ChangeStatusResponse extends ReservationBase {
  statusId: number;
  updatedBy?: string;
  createdBy?: string;
}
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
