import { loginUser } from "../../src/shared/firebase/firebaseAuth";
import { signInWithEmailAndPassword } from "firebase/auth";

jest.mock("firebase/auth");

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
describe("loginUser edge cases", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should login successfully with valid credentials", async () => {
    const mockUser = { uid: "123", email: "test@example.com" };
    (signInWithEmailAndPassword as jest.Mock).mockResolvedValueOnce({ user: mockUser });

    const result = await loginUser("test@example.com", "password123");

    expect(result).toHaveProperty("uid");
    expect(result).toHaveProperty("email");
  });

  it("should throw on invalid credentials", async () => {
    (signInWithEmailAndPassword as jest.Mock).mockRejectedValueOnce({ message: "Invalid credentials" });

    await expect(loginUser("wrong@example.com", "badpass")).rejects.toThrow("Invalid credentials");
  });


  it("should throw if email or password is empty", async () => {
    await expect(loginUser("", "")).rejects.toThrow("Missing credentials");
  });

  it("should throw on null/undefined inputs", async () => {
    await expect(loginUser(null as any, "password")).rejects.toThrow("Invalid input");
    await expect(loginUser("email", undefined as any)).rejects.toThrow("Invalid input");
  });

  it("should throw on network error", async () => {
    (signInWithEmailAndPassword as jest.Mock).mockRejectedValueOnce({ message: "Network Error" });

    await expect(loginUser("network@test.com", "password")).rejects.toThrow("Network Error");
  });

  it("should throw on unexpected error object", async () => {
    (signInWithEmailAndPassword as jest.Mock).mockRejectedValueOnce(new Error("Unknown Error"));

    await expect(loginUser("unknown@test.com", "password")).rejects.toThrow("Unknown Error");
  });

  it("should handle multiple consecutive calls", async () => {
    const mockUser = { uid: "456", email: "multi@test.com" };
    (signInWithEmailAndPassword as jest.Mock).mockResolvedValue({ user: mockUser });

    const r1 = await loginUser("multi@test.com", "pass1");
    const r2 = await loginUser("multi@test.com", "pass2");

    expect(r1).toEqual(mockUser);
    expect(r2).toEqual(mockUser);
  });
});
