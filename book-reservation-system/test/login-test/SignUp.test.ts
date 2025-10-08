import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { SignUpUser } from "../../src/shared/firebase/firebaseAuth";

jest.mock("firebase/auth", () => ({
  getAuth: jest.fn(() => ({})),
  createUserWithEmailAndPassword: jest.fn(),
  signInWithEmailAndPassword: jest.fn(),
  signOut: jest.fn(() => Promise.resolve()),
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

describe("SignUp edge cases", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should signup successfully with valid credentials", async () => {
    const mockUser = { uid: "001", email: "newuser@test.com" };
    (createUserWithEmailAndPassword as jest.Mock).mockResolvedValueOnce({ user: mockUser });

    const result = await SignUpUser("new1user@test.com", "password123");

    console.log("Result from SignUpUser:", result);

    expect(result).toHaveProperty("uid");
    expect(result).toHaveProperty("email");

  });


  it("should throw if email or password is missing", async () => {
    await expect(SignUpUser("", "pass")).rejects.toThrow("Missing credentials");
    await expect(SignUpUser("test@test.com", "")).rejects.toThrow("Missing credentials");
  });

  it("should throw on invalid input types", async () => {
    await expect(SignUpUser(null as any, "pass")).rejects.toThrow("Invalid input");
    await expect(SignUpUser("test@test.com", 123 as any)).rejects.toThrow("Invalid input");
  });

  it("should throw on duplicate email error", async () => {
    (createUserWithEmailAndPassword as jest.Mock).mockRejectedValueOnce({ message: "Email already in use" });
    await expect(SignUpUser("duplicate@test.com", "password")).rejects.toThrow("Email already in use");
  });

  it("should throw on weak password error", async () => {
    (createUserWithEmailAndPassword as jest.Mock).mockRejectedValueOnce({ message: "Weak password" });
    await expect(SignUpUser("weak@test.com", "123")).rejects.toThrow("Weak password");
  });

  it("should throw on network error", async () => {
    (createUserWithEmailAndPassword as jest.Mock).mockRejectedValueOnce({ message: "Network Error" });
    await expect(SignUpUser("network@test.com", "password")).rejects.toThrow("Network Error");
  });

  it("should throw on unexpected error", async () => {
    (createUserWithEmailAndPassword as jest.Mock).mockRejectedValueOnce(new Error("Unknown Error"));
    await expect(SignUpUser("unexpected@test.com", "password")).rejects.toThrow("Unknown Error");
  });
});
