import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Navbar from "../../src/components/layout/navbar/Navbar";
import configureStore from "redux-mock-store";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => delete store[key],
    clear: () => (store = {}),
  };
})();
Object.defineProperty(window, "localStorage", { value: localStorageMock });

const mockedNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockedNavigate,
}));

jest.mock("firebase/auth", () => ({
  signInWithEmailAndPassword: jest.fn(),
  createUserWithEmailAndPassword: jest.fn(),
  getAuth: jest.fn(() => ({})),
  signOut: jest.fn(() => Promise.resolve()),
}));

jest.mock("../../src/shared/firebase/config", () => ({
  Auth: {},
}));

jest.mock("../../src/features/notifications/services/notificationService", () => ({
  getAllNotifications: jest.fn(() =>
    Promise.resolve([
      { id: 1, message: "Admin loaned book-15", isRead: false, createdDate: "2025-10-17T14:30:00Z" },
    ])
  ),
  markNotificationAsRead: jest.fn(),
}));

jest.mock("../../src/features/notifications/components/NotificationWrapper", () => ({
  __esModule: true,
  default: () => <div>No new notifications</div>,
}));

const mockStore = configureStore([]);

describe("Navbar Component", () => {
  let store: ReturnType<typeof mockStore>;

  beforeEach(() => {
    localStorage.clear();
    mockedNavigate.mockClear();
    store = mockStore({
      auth: {
        user: {
          firstName: "John",
          lastName: "Doe",
          email: "john@example.com",
          role: "Admin",
          token: "fake-token",
        },
      },
      notifications: { unreadCount: 0 },
    });
  });

  it("renders without crashing and shows user initials", () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <Navbar sidebarOpen={false} setSidebarOpen={() => {}} />
        </BrowserRouter>
      </Provider>
    );
    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("renders sidebar toggle button only for Admin role", () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <Navbar sidebarOpen={false} setSidebarOpen={() => {}} />
        </BrowserRouter>
      </Provider>
    );
    expect(screen.getByTestId("menu-button")).toBeInTheDocument();
  });

  it("hides sidebar toggle button for non-admin role", () => {
    const userStore = mockStore({
      auth: {
        user: {
          firstName: "Alice",
          lastName: "Smith",
          email: "alice@example.com",
          role: "User",
          token: "fake-token",
        },
      },
    });

    render(
      <Provider store={userStore}>
        <BrowserRouter>
          <Navbar sidebarOpen={false} setSidebarOpen={() => {}} />
        </BrowserRouter>
      </Provider>
    );
    expect(screen.queryByTestId("menu-button")).not.toBeInTheDocument();
  });

  it("navigates to /home when title button clicked", () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <Navbar sidebarOpen={false} setSidebarOpen={() => {}} />
        </BrowserRouter>
      </Provider>
    );
    const titleButton = screen.getByTestId("titleButton");
    fireEvent.click(titleButton);
    expect(mockedNavigate).toHaveBeenCalledWith("/home");
  });

  it("notification icon toggles notification popover", async () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <Navbar sidebarOpen={false} setSidebarOpen={() => {}} />
        </BrowserRouter>
      </Provider>
    );
    const notifBtn = screen.getByTestId("notif-button");

    expect(screen.queryByText(/no new notifications/i)).not.toBeInTheDocument();

    fireEvent.click(notifBtn);
    await waitFor(() => {
      expect(screen.getByText(/no new notifications/i)).toBeInTheDocument();
    });
  });

  it("opens profile menu and triggers logout", async () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <Navbar sidebarOpen={false} setSidebarOpen={() => {}} />
        </BrowserRouter>
      </Provider>
    );

    fireEvent.click(screen.getByTestId("profile-button"));
    const logoutItem = await screen.findByText(/logout/i);
    expect(logoutItem).toBeInTheDocument();

    fireEvent.click(logoutItem);
    await waitFor(() => {
      expect(mockedNavigate).toHaveBeenCalledWith("/login");
    });
  });
});
