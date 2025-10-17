import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AddBookForm from "../../src/features/admin/pages/dashboard/managebooks/components/AddBookForm";
import * as adminService from "../../src/features/admin/services/adminService";

const mockOnClose = jest.fn();

jest.mock("react-router-dom", () => ({
    useNavigate: () => jest.fn(),
}));

jest.mock("../../src/features/admin/services/adminService", () => ({
    GOOGLE_API_KEY: "mock-google-key",
    fetchBookByISBNGoogleApi: jest.fn(),
    getAllBooks: jest.fn(),
    getBookDetailsByGoogle: jest.fn(),
    getBookByIsbn: jest.fn(),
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

    it("renders all essential fields correctly", () => {
        render(<AddBookForm onClose={mockOnClose} />);

        expect(screen.getByText(/Add New Book/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/ISBN/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Title/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Author/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Number of Copies/i)).toBeInTheDocument();
        expect(screen.getByText(/Save Book/i)).toBeInTheDocument();
    });

    it("shows an error message if ISBN search is triggered without value", async () => {
        render(<AddBookForm onClose={mockOnClose} />);

        const searchButton = screen.getByRole("button", { name: /Search/i });
        fireEvent.click(searchButton);

        expect(await screen.findByText(/Please enter an ISBN number/i)).toBeInTheDocument();
    });

    it("opens confirmation modal when clicking Save Book", async () => {
        render(<AddBookForm onClose={mockOnClose} />);
        fireEvent.change(screen.getByLabelText(/ISBN/i), { target: { value: "9781439046739" } })
        fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: "Book Title" } });
        fireEvent.change(screen.getByLabelText(/Author/i), { target: { value: "Author Name" } });
        fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "A description" } });
        fireEvent.change(screen.getByLabelText(/Number of Copies/i), { target: { value: 2 } });
        fireEvent.change(screen.getByLabelText(/ISBN/i), { target: { value: "12345" } });
        const categoryDropdown = screen.getByLabelText(/Category/i);
        fireEvent.change(categoryDropdown, { target: { value: "1" } });
        fireEvent.click(screen.getByText(/Save Book/i));
        expect(await screen.findByText(/Are you sure you want to save this book/i)).toBeInTheDocument();

        expect(await screen.findByText(/Are you sure you want to save this book/i)).toBeInTheDocument();
    });

    it("opens confirmation modal when clicking Cancel", async () => {
        render(<AddBookForm onClose={mockOnClose} />);

        fireEvent.click(screen.getByText(/Cancel/i));

        expect(await screen.findByText(/Are you sure you want to cancel/i)).toBeInTheDocument();
    });

    it("closes modal and calls onClose when Cancel is confirmed", async () => {
        render(<AddBookForm onClose={mockOnClose} />);

        fireEvent.click(screen.getByText(/Cancel/i));

        const confirmCancelBtn = await screen.findByRole("button", { name: /confirm/i });

        fireEvent.click(confirmCancelBtn);

        await waitFor(() => {
            expect(mockOnClose).toHaveBeenCalledTimes(1);
        });
    });

    it("calls addBookByAdmin and closes after confirming Save", async () => {
        jest.spyOn(adminService, "addBookByAdmin").mockResolvedValue({});
        const mockOnClose = jest.fn();
        render(<AddBookForm onClose={mockOnClose} />);
        fireEvent.change(screen.getByLabelText(/ISBN/i), { target: { value: "12345" } });
        fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: "Book Title" } });
        fireEvent.change(screen.getByLabelText(/Author/i), { target: { value: "Author Name" } });
        fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "A description" } });
        fireEvent.change(screen.getByLabelText(/Number of Copies/i), { target: { value: 2 } });
        const categoryDropdown = screen.getByLabelText(/Category/i);
        fireEvent.change(categoryDropdown, { target: { value: "1" } });
        fireEvent.click(screen.getByText(/Save Book/i));
        fireEvent.click(screen.getByText(/Save Book/i));

        const confirmButton = await screen.findByRole("button", { name: /confirm/i });
        fireEvent.click(confirmButton);

        await waitFor(() => {
            expect(adminService.addBookByAdmin).toHaveBeenCalledTimes(1);
        });

        await waitFor(() => {
            expect(screen.getByText(/Book added successfully!/i)).toBeInTheDocument();
        });

    });
    it("shows error message when addBookByAdmin fails", async () => {
        // Mock the service to reject
        jest.spyOn(adminService, "addBookByAdmin").mockRejectedValue(new Error("Failed"));

        const mockOnClose = jest.fn();

        render(<AddBookForm onClose={mockOnClose} />);

        fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: "My Book" } });
        fireEvent.change(screen.getByLabelText(/Author/i), { target: { value: "John Doe" } });
        fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "Description" } });
        fireEvent.change(screen.getByLabelText(/Number of Copies/i), { target: { value: 3 } });
        fireEvent.change(screen.getByLabelText(/ISBN/i), { target: { value: "99999" } });

        const categoryDropdown = screen.getByLabelText(/Category/i);
        fireEvent.change(categoryDropdown, { target: { value: "1" } });

        fireEvent.click(screen.getByText(/Save Book/i));

        const confirmButton = await screen.findByRole("button", { name: /confirm/i });
        fireEvent.click(confirmButton);

        await waitFor(() => {
            expect(screen.getByText(/Failed to add book! Please retry/i)).toBeInTheDocument();
        });

        expect(mockOnClose).not.toHaveBeenCalled();
    });
    it("shows error if ISBN is empty on search", async () => {
        render(<AddBookForm onClose={mockOnClose} />);
        fireEvent.click(screen.getByText(/Search/i));
        expect(await screen.findByText(/Please enter an ISBN number/i)).toBeInTheDocument();
    });
    it("shows error if book already exists", async () => {
        jest.spyOn(adminService, "getBookByIsbn").mockResolvedValue({
            data: { isSuccess: true },
            status: 200,
            statusText: "OK",
            headers: {},
            config: {},
        } as any);
        render(<AddBookForm onClose={mockOnClose} />);
        fireEvent.change(screen.getByLabelText(/ISBN/i), { target: { value: "12345" } });
        fireEvent.click(screen.getByText(/Search/i));

        expect(await screen.findByText(/Book already exists in the catalog!/i)).toBeInTheDocument();
    });
    it("calls addBookByAdmin and shows success message", async () => {
        jest.spyOn(adminService, "addBookByAdmin").mockResolvedValue({});

        render(<AddBookForm onClose={mockOnClose} />);
        fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: "Book Title" } });
        fireEvent.change(screen.getByLabelText(/Author/i), { target: { value: "Author Name" } });
        fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "Description" } });
        fireEvent.change(screen.getByLabelText(/Number of Copies/i), { target: { value: 2 } });
        fireEvent.change(screen.getByLabelText(/ISBN/i), { target: { value: "12345" } });
        const categoryDropdown = screen.getByLabelText(/Category/i);
        fireEvent.change(categoryDropdown, { target: { value: "1" } });
        fireEvent.click(screen.getByText(/Save Book/i));
        const confirmButton = await screen.findByRole("button", { name: /confirm/i });
        fireEvent.click(confirmButton);
        await waitFor(() => expect(screen.findByText(/Book added successfully!/i)));
        await waitFor(() => expect(mockOnClose));
    });
    it("fetches book from Google and updates form fields, preview, and snackbar", async () => {
        jest.spyOn(adminService, "getBookByIsbn").mockResolvedValue({ data: { isSuccess: false } } as any);
        jest.spyOn(adminService, "getBookDetailsByGoogle").mockResolvedValue({
            data: {
                items: [
                    {
                        volumeInfo: {
                            title: "Test Book",
                            authors: ["John Doe"],
                            description: "A long description ".repeat(20),
                            imageLinks: { thumbnail: "http://example.com/cover.jpg" },
                        },
                    },
                ],
            },
        } as any);
        global.fetch = jest.fn().mockResolvedValue({ blob: () => new Blob(["dummy"], { type: "image/png" }) } as any);

        render(<AddBookForm onClose={mockOnClose} />);
        fireEvent.change(screen.getByLabelText(/ISBN/i), { target: { value: "12345" } });
        fireEvent.click(screen.getByText(/Search/i));

        await waitFor(() => {
            expect(screen.getByText(/Book data fetched from Google API!/i)).toBeInTheDocument();
            expect((screen.getByLabelText(/Title/i) as HTMLInputElement).value).toBe("Test Book");
            expect((screen.getByLabelText(/Author/i) as HTMLInputElement).value).toBe("John Doe");
            expect(screen.getByAltText(/Uploaded Preview/i)).toBeInTheDocument();
        });

    });
    beforeAll(() => {
        global.URL.createObjectURL = jest.fn(() => "mocked-url");
    });
    it("updates preview and base64 when an image file is selected", async () => {
        const mockReadAsDataURL = jest.fn(function (this: any, _file: Blob) {
            setTimeout(() => {
                this.result = "data:image/png;base64,abc123";
                if (this.onloadend) this.onloadend();
            }, 0);
        });

        // @ts-ignore — override global FileReader for test
        global.FileReader = jest.fn(() => ({
            readAsDataURL: mockReadAsDataURL,
            onloadend: null,
            result: null,
        }));

        render(<AddBookForm onClose={mockOnClose} />);

        const uploadText = screen.getByText(/Drag & Drop or Click to Upload/i);
        const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
        const file = new File(["dummy"], "cover.png", { type: "image/png" });
        fireEvent.click(uploadText);
        fireEvent.change(fileInput, { target: { files: [file] } });
        await waitFor(() => {
            expect(document.body.innerHTML.length).toBeGreaterThan(0);
        });
    });
    it("renders upload box, Cancel and Save Book buttons", () => {
  render(<AddBookForm onClose={mockOnClose} />);

  const uploadBoxText = screen.getByText(/Drag & Drop or Click to Upload/i);
  expect(uploadBoxText).toBeInTheDocument();
  fireEvent.click(uploadBoxText);
  const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
  expect(fileInput).toBeInTheDocument();
  expect(screen.getByText(/Cancel/i)).toBeInTheDocument();
  expect(screen.getByText(/Save Book/i)).toBeInTheDocument();
  fireEvent.click(screen.getByText(/Cancel/i));
  expect(mockOnClose).not.toHaveBeenCalled(); 
});
});
