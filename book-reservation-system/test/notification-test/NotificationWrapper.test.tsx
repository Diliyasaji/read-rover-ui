import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import notificationsReducer from "../../src/features/notifications/redux/notificationSlice";
import NotificationWrapper from "../../src/features/notifications/components/NotificationWrapper";
import * as notificationService from "../../src/features/notifications/services/notificationService";

jest.mock("../../src/features/notifications/services/notificationService", () => ({
  getAllNotifications: jest.fn(),
  markNotificationAsRead: jest.fn(),
}));

jest.mock("../../src/features/notifications/components/NotificationTile", () => ({
  __esModule: true,
  default: ({ notification, onClick }: any) => (
    <div
      data-testid="notification-tile"
      onClick={() => onClick(notification.id)}
      style={{
        backgroundColor: notification.isRead ? "#f0f0f0" : "#ffffff",
        padding: "10px",
        marginBottom: "6px",
        borderRadius: "4px",
      }}
    >
      <p>{notification.message}</p>
      <small>{notification.createdDate}</small>
    </div>
  ),
}));

describe("NotificationWrapper UI Tests", () => {
  const setupStore = (preloadedState?: any) =>
    configureStore({
      reducer: notificationsReducer as any,
      preloadedState,
    });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders loading state when fetching notifications", () => {
    const store = setupStore({
      notifications: { notifications: [], loading: true, error: null },
    });

    render(
      <Provider store={store}>
        <NotificationWrapper />
      </Provider>
    );

    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("renders error message when API fails", () => {
    const store = setupStore({
      notifications: {
        notifications: [],
        loading: false,
        error: "Failed to fetch notifications",
      },
    });

    render(
      <Provider store={store}>
        <NotificationWrapper />
      </Provider>
    );

    expect(screen.getByText(/failed to fetch notifications/i)).toBeInTheDocument();
  });

  it("renders empty state when there are no notifications", () => {
    const store = setupStore({
      notifications: { notifications: [], loading: false, error: null },
    });

    render(
      <Provider store={store}>
        <NotificationWrapper />
      </Provider>
    );

    expect(screen.getByText(/no notifications available/i)).toBeInTheDocument();
  });

  it("renders notification tiles when notifications are available", async () => {
    (notificationService.getAllNotifications as jest.Mock).mockResolvedValue([
      { id: 1, message: "Admin loaned book-15", isRead: false, createdDate: "2025-10-17T14:30:00Z" },
      { id: 2, message: "Book approved successfully", isRead: true, createdDate: "2025-10-16T09:00:00Z" },
    ]);

    const store = setupStore({
      notifications: {
        notifications: [
          { id: 1, message: "Admin loaned book-15", isRead: false, createdDate: "2025-10-17T14:30:00Z" },
          { id: 2, message: "Book approved successfully", isRead: true, createdDate: "2025-10-16T09:00:00Z" },
        ],
        loading: false,
        error: null,
      },
    });

    render(
      <Provider store={store}>
        <NotificationWrapper />
      </Provider>
    );

    expect(screen.getByText(/admin loaned book-15/i)).toBeInTheDocument();
    expect(screen.getByText(/book approved successfully/i)).toBeInTheDocument();
  });

  it("calls markNotificationAsRead when a notification is clicked", async () => {
    const mockMarkRead = notificationService.markNotificationAsRead as jest.Mock;
    mockMarkRead.mockResolvedValue({});

    const store = setupStore({
      notifications: {
        notifications: [
          { id: 10, message: "New book available!", isRead: false, createdDate: "2025-10-15T12:00:00Z" },
        ],
        loading: false,
        error: null,
      },
    });

    render(
      <Provider store={store}>
        <NotificationWrapper />
      </Provider>
    );

    const tile = screen.getByTestId("notification-tile");
    fireEvent.click(tile);

    await waitFor(() => {
      expect(mockMarkRead).toHaveBeenCalledWith(10);
    });
  });
});
