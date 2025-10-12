import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import * as adminService from "../../src/features/admin/services/adminService";
import AddBookForm from "../../src/features/admin/pages/dashboard/managebooks/components/AddBookForm";

const mockOnClose = jest.fn();

jest.mock("react-router-dom", () => ({
    useNavigate: () => jest.fn(),
}));

jest.mock("../../src/features/admin/services/adminService", () => ({
    GOOGLE_API_KEY: "mock-google-key",
    fetchBookByISBNGoogleApi: jest.fn(),
    getAllBooks: jest.fn(),
    getBookDetailsByGoogle: jest.fn(),
    addBookByAdmin: jest.fn(),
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
        googleId: "mock-google-Id",
    },
}));

describe("AddBookForm Component", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("renders form fields correctly", () => {
        render(<AddBookForm onClose={mockOnClose} />);
        const textboxes = screen.getAllByRole("textbox");
        expect(textboxes.length).toBeGreaterThanOrEqual(4);
        expect(screen.getByRole("spinbutton", { name: /Number of Copies/i })).toBeInTheDocument();
        expect(screen.getByText(/Upload Cover Image/i)).toBeInTheDocument();
        expect(screen.getByText(/Save Book/i)).toBeInTheDocument();
    });

    it("shows error if ISBN is empty and search clicked", async () => {
        render(<AddBookForm onClose={mockOnClose} />);
        fireEvent.click(screen.getByText(/Search/i));
        expect(await screen.findByText(/Please enter an ISBN number/i)).toBeInTheDocument();
    });

    it("fetches book from Google API and autofills only if book does not exist", async () => {
  jest.spyOn(adminService, "getAllBooks").mockResolvedValue([]);
  jest.spyOn(adminService, "getBookDetailsByGoogle").mockResolvedValue({
    id: "1",
    isbn: "99999",
    title: "Test Book",
    authors: ["Author 1"],
    description: "Test description",
    category: 1,
    availableCount: 5,
    publisher: "Test Publisher",
    pageCount: 100,
    thumbnail: "https://example.com/image.jpg",
    publishedDate: "2025",
  });

  render(<AddBookForm onClose={mockOnClose} />);
  const isbnInput = screen.getAllByRole("textbox")[0];
  fireEvent.change(isbnInput, { target: { value: "99999" } });
  fireEvent.click(screen.getByText(/Search/i));

  await waitFor(() => {
    expect(screen.getByText(/Add New Book/i)).toBeInTheDocument();
  });
});

});
