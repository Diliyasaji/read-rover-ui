import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BookCard from "../../src/components/common/BookCard";

jest.mock("../../src/shared/constants/constant", () => ({
  backupCoverImg: "/fallback.jpg",
  blobUrl: "blob:",
  googleUrl: "https://books.googleusercontent.com/",
}));
const baseBook: any = {
  id: 1, title: "Clean Code", author: "Robert C. Martin", category: "Programming",
  coverImageUrl: "https://books.googleusercontent.com/cover.jpg",
};

test("renders title, author, category", () => {
  render(<BookCard book={baseBook} />);
  expect(screen.getByText("Clean Code")).toBeInTheDocument();
  expect(screen.getByText("Robert C. Martin")).toBeInTheDocument();
  expect(screen.getByText("Programming")).toBeInTheDocument();
});

test("falls back to backupCoverImg when url not allowed", () => {
  const book = { ...baseBook, coverImageUrl: "https://example.com/x.jpg" };
  render(<BookCard book={book} />);
  const img = screen.getByRole("img") as HTMLImageElement;
  expect(img.src).toMatch(/\/fallback.jpg$/);
});

test("clicking card calls setSelectedBook", () => {
  const setter = jest.fn();
  render(<BookCard book={baseBook} setSelectedBook={setter} />);
  fireEvent.click(screen.getByText("Clean Code"));
  expect(setter).toHaveBeenCalledWith(baseBook);
});

test("admin menu button calls onOpenMenu", () => {
  const onOpenMenu = jest.fn();
  render(<BookCard book={baseBook} isAdminAccess onOpenMenu={onOpenMenu} />);
  fireEvent.click(screen.getByLabelText(/more options/i));
  expect(onOpenMenu).toHaveBeenCalled();
});
