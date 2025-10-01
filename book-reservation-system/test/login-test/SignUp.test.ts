import { createUserWithEmailAndPassword } from "firebase/auth";
import { SignUpUser } from "../../src/shared/firebase/firebaseAuth";
jest.mock("firebase/auth");

describe("SignUp edge cases", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should signup successfully with valid credentials", async () => {
    const mockUser = { uid: "001", email: "newuser@test.com" };
    (createUserWithEmailAndPassword as jest.Mock).mockResolvedValueOnce({ user: mockUser });

    const result = await SignUpUser("newuser@test.com", "password123");

    expect(result).toEqual(mockUser);
    expect(createUserWithEmailAndPassword).toHaveBeenCalledWith(expect.anything(), "newuser@test.com", "password123");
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