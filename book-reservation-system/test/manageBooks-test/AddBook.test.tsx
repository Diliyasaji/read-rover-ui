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
    global.fetch = jest.fn().mockResolvedValue({
      blob: () => Promise.resolve(new Blob(["dummy"], { type: "image/png" })),
    });
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("shows snackbar error when ISBN is empty", async () => {
    render(<AddBookForm onClose={mockOnClose} />);
    fireEvent.click(screen.getByRole("button", { name: /search/i }));

    expect(
      await screen.findByText(/please enter an isbn number/i)
    ).toBeInTheDocument();
  });

  it("shows inline validation error when ISBN length is not 13", async () => {
    render(<AddBookForm onClose={mockOnClose} />);
    fireEvent.change(screen.getByLabelText(/isbn/i), {
      target: { value: "12345" },
    });

    await waitFor(() => {
      expect(
        screen.getByText(/isbn must be exactly 13 digits/i)
      ).toBeInTheDocument();
    });
  });

  it("opens confirmation modal on Cancel click", async () => {
    render(<AddBookForm onClose={mockOnClose} />);
    fireEvent.click(screen.getByText(/cancel/i));

    expect(
      await screen.findByText(/are you sure you want to cancel/i)
    ).toBeInTheDocument();
  });

  it("shows snackbar error if book already exists", async () => {
    jest.spyOn(adminService, "getBookByIsbn").mockResolvedValue({
      data: { isSuccess: true },
    } as any);

    render(<AddBookForm onClose={mockOnClose} />);
    fireEvent.change(screen.getByLabelText(/isbn/i), {
      target: { value: "1234567890123" },
    });
    fireEvent.click(screen.getByRole("button", { name: /search/i }));

    expect(await screen.findByText(/book already exist/i)).toBeInTheDocument();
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

    render(<AddBookForm onClose={mockOnClose} />);
    fireEvent.change(screen.getByLabelText(/isbn/i), {
      target: { value: "1234567890123" },
    });
    fireEvent.click(screen.getByText(/search/i));

    await waitFor(() => {
      expect(
        screen.getByText(/book data fetched from google api/i)
      ).toBeInTheDocument();
      expect(
        (screen.getByLabelText(/title/i) as HTMLInputElement).value
      ).toBe("Test Book");
      expect(
        (screen.getByLabelText(/author/i) as HTMLInputElement).value
      ).toBe("John Doe");
      expect(screen.getByAltText(/uploaded preview/i)).toBeInTheDocument();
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
    const uploadText = screen.getByText(/drag & drop or click to upload/i);
    fireEvent.click(uploadText);

    const fileInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    const file = new File(["dummy"], "cover.png", { type: "image/png" });

    fireEvent.change(fileInput, { target: { files: [file] } });

    await waitFor(() => {
      expect(mockReadAsDataURL).toHaveBeenCalled();
      expect(global.URL.createObjectURL).toHaveBeenCalledWith(file);
    });
  });
});
