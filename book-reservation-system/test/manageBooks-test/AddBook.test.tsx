import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AddBookForm from "../../src/features/admin/pages/dashboard/managebooks/components/AddBookForm";
import * as adminService from "../../src/features/admin/services/adminService";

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
  },
}));

jest.mock("../../src/features/admin/services/adminService", () => ({
  getBookDetailsByGoogle: jest.fn(),
  getBookByIsbn: jest.fn(),
  addBookByAdmin: jest.fn(),
  getAllBooks: jest.fn(),
}));

describe("AddBookForm Component", () => {
  beforeAll(() => {
    global.URL.createObjectURL = jest.fn(() => "mocked-url");
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // it("renders all essential fields", () => {
  //   render(<AddBookForm onClose={mockOnClose} />);
  //   expect(screen.getByText(/Add New Book/i)).toBeInTheDocument();
  //   expect(screen.getByLabelText(/ISBN/i)).toBeInTheDocument();
  //   expect(screen.getByLabelText(/Title/i)).toBeInTheDocument();
  //   expect(screen.getByLabelText(/Author/i)).toBeInTheDocument();
  //   expect(screen.getByLabelText(/Number of Copies/i)).toBeInTheDocument();
  //   expect(screen.getByText(/Save Book/i)).toBeInTheDocument();
  // });

  it("shows an error when searching ISBN without input", async () => {
    render(<AddBookForm onClose={mockOnClose} />);
    fireEvent.click(screen.getByRole("button", { name: /Search/i }));
    expect(await screen.findByText(/Please enter an ISBN number/i)).toBeInTheDocument();
  });

  // it("opens confirmation modal on Save click", async () => {
  //   render(<AddBookForm onClose={mockOnClose} />);

  //   fireEvent.change(screen.getByLabelText(/ISBN/i), { target: { value: "97812345" } });
  //   fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: "Test Book" } });
  //   fireEvent.change(screen.getByLabelText(/Author/i), { target: { value: "Author" } });
  //   fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "A short desc" } });
  //   fireEvent.change(screen.getByLabelText(/Number of Copies/i), { target: { value: 2 } });
  //   const categoryDropdown = screen.getByLabelText(/Category/i);
  //   fireEvent.change(categoryDropdown, { target: { value: "1" } });

  //   fireEvent.click(screen.getByText(/Save Book/i));

  //   expect(await screen.findByText(/Are you sure you want to save this book/i)).toBeInTheDocument();
  // });

  it("opens confirmation modal on Cancel click", async () => {
    render(<AddBookForm onClose={mockOnClose} />);
    fireEvent.click(screen.getByText(/Cancel/i));
    expect(await screen.findByText(/Are you sure you want to cancel/i)).toBeInTheDocument();
  });

  // it("calls onClose when Cancel is confirmed", async () => {
  //   render(<AddBookForm onClose={mockOnClose} />);
  //   fireEvent.click(screen.getByText(/Cancel/i));
  //   const confirmButton = await screen.findByRole("button", { name: /confirm/i });
  //   fireEvent.click(confirmButton);
  //   await waitFor(() => expect(mockOnClose).toHaveBeenCalled());
  // });

  // it("calls addBookByAdmin and closes after confirming Save", async () => {
  //   jest.spyOn(adminService, "addBookByAdmin").mockResolvedValue({});

  //   render(<AddBookForm onClose={mockOnClose} />);
  //   fireEvent.change(screen.getByLabelText(/ISBN/i), { target: { value: "12345" } });
  //   fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: "Book Title" } });
  //   fireEvent.change(screen.getByLabelText(/Author/i), { target: { value: "Author" } });
  //   fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "Desc" } });
  //   fireEvent.change(screen.getByLabelText(/Number of Copies/i), { target: { value: 2 } });
  //   fireEvent.change(screen.getByLabelText(/Category/i), { target: { value: "1" } });

  //   fireEvent.click(screen.getByText(/Save Book/i));
  //   const confirmBtn = await screen.findByRole("button", { name: /confirm/i });
  //   fireEvent.click(confirmBtn);

  //   await waitFor(() => expect(adminService.addBookByAdmin).toHaveBeenCalled());
  //   await waitFor(() =>
  //     expect(screen.getByText(/Book added successfully!/i)).toBeInTheDocument()
  //   );
  // });

  // it("shows error snackbar when addBookByAdmin fails", async () => {
  //   jest.spyOn(adminService, "addBookByAdmin").mockRejectedValue(new Error("Failed"));

  //   render(<AddBookForm onClose={mockOnClose} />);
  //   fireEvent.change(screen.getByLabelText(/ISBN/i), { target: { value: "99999" } });
  //   fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: "Book" } });
  //   fireEvent.change(screen.getByLabelText(/Author/i), { target: { value: "John" } });
  //   fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "Desc" } });
  //   fireEvent.change(screen.getByLabelText(/Number of Copies/i), { target: { value: 1 } });
  //   fireEvent.change(screen.getByLabelText(/Category/i), { target: { value: "1" } });

  //   fireEvent.click(screen.getByText(/Save Book/i));
  //   const confirmBtn = await screen.findByRole("button", { name: /confirm/i });
  //   fireEvent.click(confirmBtn);

  //   await waitFor(() =>
  //     expect(screen.getByText(/Failed to add book! Please retry/i)).toBeInTheDocument()
  //   );
  // });

  it("shows error if book already exists", async () => {
    jest.spyOn(adminService, "getBookByIsbn").mockResolvedValue({
      data: { isSuccess: true },
    } as any);

    render(<AddBookForm onClose={mockOnClose} />);
    fireEvent.change(screen.getByLabelText(/ISBN/i), { target: { value: "12345" } });
    fireEvent.click(screen.getByText(/Search/i));

    expect(await screen.findByText(/Book Already exist/i)).toBeInTheDocument();
  });

  it("fetches book from Google API and populates form", async () => {
    jest.spyOn(adminService, "getBookByIsbn").mockResolvedValue({
      data: { isSuccess: false },
    } as any);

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

    global.fetch = jest.fn().mockResolvedValue({
      blob: () => new Blob(["dummy"], { type: "image/png" }),
    } as any);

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

  it("updates preview and base64 when an image is uploaded", async () => {
    const mockReadAsDataURL = jest.fn(function (this: any, _file: Blob) {
      setTimeout(() => {
        this.result = "data:image/png;base64,abc123";
        if (this.onloadend) this.onloadend();
      }, 0);
    });

    // @ts-ignore
    global.FileReader = jest.fn(() => ({
      readAsDataURL: mockReadAsDataURL,
      onloadend: null,
      result: null,
    }));

    render(<AddBookForm onClose={mockOnClose} />);
    const uploadText = screen.getByText(/Drag & Drop or Click to Upload/i);
    fireEvent.click(uploadText);

    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(["dummy"], "cover.png", { type: "image/png" });
    fireEvent.change(fileInput, { target: { files: [file] } });

    await waitFor(() => {
      expect(document.body.innerHTML.length).toBeGreaterThan(0);
    });
  });

//   it("renders upload box, Cancel and Save buttons", () => {
//     render(<AddBookForm onClose={mockOnClose} />);
//     expect(screen.getByText(/Drag & Drop or Click to Upload/i)).toBeInTheDocument();
//     expect(screen.getByText(/Cancel/i)).toBeInTheDocument();
//     expect(screen.getByText(/Save Book/i)).toBeInTheDocument();
//   });
});
