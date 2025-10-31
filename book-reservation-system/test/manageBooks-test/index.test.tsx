import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BookCatalog from "../../src/components/common/BookCatalog";

jest.mock("../../src/components/common/BookCard", () => (props: any) => (
  <div data-testid="book-card">{props.book.title}</div>
));

const makeBooks = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ id: i+1, title: `Book ${i+1}`, author: "A", category: "C", coverImageUrl: "" }));

test("renders books and updates page via Pagination", () => {
  const booksData: any = { books: makeBooks(3), totalPages: 5 };
  const setPage = jest.fn();

  render(<BookCatalog booksData={booksData} page={2} setPage={setPage} />);

  expect(screen.getAllByTestId("book-card")).toHaveLength(3);

  const goTo3 = screen.getByRole("button", { name: "Go to page 3" });
  fireEvent.click(goTo3);
  expect(setPage).toHaveBeenCalledWith(3);
});
