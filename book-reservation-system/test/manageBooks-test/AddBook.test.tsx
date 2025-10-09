// AddBookForm.test.tsx
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import * as adminService from "../../src/features/admin/services/adminService"
import AddBookForm from "../../src/features/admin/pages/dashboard/managebooks/components/AddBookForm";

const mockOnClose = jest.fn();

jest.mock("react-router-dom", () => ({
    useNavigate: () => jest.fn(),
}));
jest.mock("../../src/service/interceptor/Interceptor", () => ({
    axiosInstance: {
        get: jest.fn(),
        post: jest.fn(),
        put: jest.fn(),
        delete: jest.fn(),
    },
}));
jest.mock("../../src/shared/firebase/config", () => ({
    firebaseConfig: {
        apiKey: "mock-api-key",
        authDomain: "mock-auth-domain",
        projectId: "mock-project-id",
        storageBucket: "mock-storage-bucket",
        messagingSenderId: "mock-sender-id",
        appId: "mock-app-id",
        measurementId: "mock-measurement-id",
    },
}));

describe("AddBookForm Component", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("renders form fields correctly", () => {
        render(<AddBookForm onClose={mockOnClose} />);

        expect(screen.getByLabelText(/Enter ISBN/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Title/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Author/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Description/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Number of Copies/i)).toBeInTheDocument();
        expect(screen.getByText(/Upload Cover Image/i)).toBeInTheDocument();
        expect(screen.getByText(/Save Book/i)).toBeInTheDocument();
    });

    it("shows error if ISBN is empty and search clicked", async () => {
        render(<AddBookForm onClose={mockOnClose} />);

        fireEvent.click(screen.getByText(/Search/i));

        expect(await screen.findByText(/Please enter an ISBN number/i)).toBeInTheDocument();
    });

    it("shows error if book already exists", async () => {
        jest.spyOn(adminService, "getAllBooks").mockResolvedValue({
            books: [{ isbn: "12345" }],
            totalBooks: 1,
            totalPages: 1,
            currentPage: 1,
            pageSize: 15,
        });

        render(<AddBookForm onClose={mockOnClose} />);

        fireEvent.change(screen.getByLabelText(/Enter ISBN/i), { target: { value: "12345" } });
        fireEvent.click(screen.getByText(/Search/i));

        expect(await screen.findByText(/Book already exists in the catalog/i)).toBeInTheDocument();
    });

    it("fetches book from Google API and autofills if not exists", async () => {
        jest.spyOn(adminService, "getAllBooks").mockResolvedValue({ books: [] });
        jest.spyOn(adminService, "fetchBookByISBNGoogleApi").mockResolvedValue({
            title: "Test Book",
            authors: ["Author 1"],
            description: "Test description",
            publishedDate: "2025",
            pageCount: 100,
            categories: ["Fiction"],
            thumbnail: "https://example.com/image.jpg",
            publisher: "Test Publisher",
        });

        render(<AddBookForm onClose={mockOnClose} />);

        fireEvent.change(screen.getByLabelText(/Enter ISBN/i), { target: { value: "99999" } });
        fireEvent.click(screen.getByText(/Search/i));

        await waitFor(() => {
            expect(screen.getByDisplayValue("Test Book")).toBeInTheDocument();
            expect(screen.getByDisplayValue("Author 1")).toBeInTheDocument();
            expect(screen.getByDisplayValue("Test description")).toBeInTheDocument();
        });

        expect(screen.getByRole("img")).toHaveAttribute("src", "https://example.com/image.jpg");
    });

    it("submits form correctly", async () => {
        jest.spyOn(adminService, "addBookByAdmin").mockResolvedValue({});

        jest.useFakeTimers(); // <--- add this

        render(<AddBookForm onClose={mockOnClose} />);

        // Fill form
        fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: "Book Title" } });
        fireEvent.change(screen.getByLabelText(/Author/i), { target: { value: "Author Name" } });
        fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "Some description" } });
        fireEvent.change(screen.getByLabelText(/Number of Copies/i), { target: { value: 5 } });
        fireEvent.change(screen.getByLabelText(/Enter ISBN/i), { target: { value: "55555" } });

        fireEvent.click(screen.getByText(/Save Book/i));

        // Wait for snackbar
        await waitFor(() => {
            expect(screen.getByText(/Book added successfully!/i)).toBeInTheDocument();
        });

        // Advance timers to trigger onClose
        jest.advanceTimersByTime(1500);

        expect(mockOnClose).toHaveBeenCalled();

        jest.useRealTimers(); // clean up
    });

});
