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
  loanedDate: string;
  decisionDate: string;
  currentTab: number;
  beforeImageUrl?: string;
  completedDate?: string;
  afterImageUrl?: string;
  onApprove?: () => void;
  onLoaned?: () => void;
  onReturn?: () => void;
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
  beforeImage?: string;
  afterImage?: string;
  dueDate?: string | null;
  username: string;
  createdDate: string;
   loanedDate: string;
  decisionDate: string;
  completedDate?: string;
}

export interface ReservationList extends ReservationBase {
  userFirstName?: string;
  userLastName?: string;
}

export interface Reservation {
  beforeImageUrl: string | undefined;
  afterImageUrl: any;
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
  loanedDate: string;
  decisionDate: string;
  completedDate?: string;
  beforeImage?: string;
  afterImage?: string;
}

export interface ReservationFilterRequest {
  status?: string;
  Username?: string;
  ISBN?: string;
  page?: number;
  size?: number;
  fromDate?: string;
  toDate?: string;
  sortOrder?: "" | "oldestToNewest";
}

export interface ReservationListProps {
  currentTab: number;
  message?: string;
  reservations: Reservation[];
  totalPages?: number;
  page?: number;
  onPageChange?: (newPage: number) => void;
}

export interface ChangedBookStatusApprove {
  reservationId: number;
  bookId: number;
}

export interface ChangedBookStatusReject {
  reservationId: number;
  bookId: number;
}

export interface ChangedBookStatusLoaned {
  reservationId: number;
  bookId: number;
  beforeImage?: File;
}

export interface ChangedBookStatusCompleted {
  reservationId: number;
  bookId: number;
  afterImage?: File;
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
