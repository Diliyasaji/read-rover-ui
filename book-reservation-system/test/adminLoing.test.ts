import loginUser from "../../book-reservation-system/src/shared/firebase/firebaseAuth"
import { signInWithEmailAndPassword, getAuth } from "firebase/auth";
import { jest } from "@jest/globals";

// Mock Firebase Auth functions
jest.mock("firebase/auth", () => ({
  signInWithEmailAndPassword: jest.fn(),
  getAuth: jest.fn(),
}));

describe("loginUser edge cases", () => {
  let mockedSignIn: jest.MockedFunction<typeof signInWithEmailAndPassword>;
  let mockedGetAuth: jest.MockedFunction<typeof getAuth>;

  beforeEach(() => {
    jest.clearAllMocks();

    mockedSignIn = signInWithEmailAndPassword as jest.MockedFunction<
      typeof signInWithEmailAndPassword
    >;

    mockedGetAuth = getAuth as jest.MockedFunction<typeof getAuth>;
    mockedGetAuth.mockReturnValue({} as any); // dummy auth object
  });


  it("should throw on invalid credentials", async () => {
    mockedSignIn.mockRejectedValueOnce({ message: "Invalid credentials" });

    await expect(loginUser("wrong@example.com", "badpass")).rejects.toThrow(
      "Invalid credentials"
    );
  });

  it("should throw if email or password is empty", async () => {
    await expect(loginUser("", "")).rejects.toThrow("Missing credentials");
  });

  it("should throw on null/undefined inputs", async () => {
    await expect(loginUser(null as any, "password")).rejects.toThrow(
      "Invalid input"
    );
    await expect(loginUser("email", undefined as any)).rejects.toThrow(
      "Invalid input"
    );
  });

  it("should throw on network error", async () => {
    mockedSignIn.mockRejectedValueOnce({ message: "Network Error" });

    await expect(loginUser("network@test.com", "password")).rejects.toThrow(
      "Network Error"
    );
  });

  it("should throw on unexpected error object", async () => {
    mockedSignIn.mockRejectedValueOnce(new Error("Unknown Error"));

    await expect(loginUser("unknown@test.com", "password")).rejects.toThrow(
      "Unknown Error"
    );
  });

  it("should handle multiple consecutive calls", async () => {
    const mockUser = { uid: "456", email: "multi@test.com" };
    mockedSignIn.mockResolvedValue({ user: mockUser } as any);

    const r1 = await loginUser("multi@test.com", "pass1");
    const r2 = await loginUser("multi@test.com", "pass2");

    expect(r1).toEqual(mockUser);
    expect(r2).toEqual(mockUser);
  });
});
