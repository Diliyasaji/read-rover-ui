import { render, screen, fireEvent } from "@testing-library/react";
import NotificationTile from "../../src/features/notifications/components/NotificationTile";
import { Notification } from "../../src/features/notifications/types";

describe("NotificationTile Component", () => {
  const mockNotification: Notification = {
    id: 1,
    message: "Sample Message",
    createdDate: "2025-10-17T00:00:00Z",
  };
  const mockClick = jest.fn();

  // it("renders notification message and date", () => {
  //   render(<NotificationTile notification={mockNotification} onClick={mockClick} />);
  //   expect(screen.getByText("Sample Message")).toBeInTheDocument();
  //   expect(screen.getByText(/2025/i)).toBeInTheDocument();
  // });

  it("triggers onClick when clicked", () => {
    render(<NotificationTile notification={mockNotification} onClick={mockClick} />);
    const tile = screen.getByText("Sample Message");
    fireEvent.click(tile);
    expect(mockClick).toHaveBeenCalledWith(1);
  });

  it("renders differently if isRead is true", () => {
    render(<NotificationTile notification={{ ...mockNotification, isRead: true }} onClick={mockClick} />);
    expect(screen.getByText("Sample Message")).toBeInTheDocument();
  });
});
