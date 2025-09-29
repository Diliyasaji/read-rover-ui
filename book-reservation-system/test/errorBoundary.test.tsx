import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ErrorBoundary from "../src/errorpage/ErrorBoundary";

const Boom = () => {
  throw new Error("boom");
  return null;
};

describe("ErrorBoundary", () => {
  it("renders fallback when a child throws", () => {
    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>
    );
    expect(screen.getByText(/something went wrong/i)).toBeTruthy();
  });
});
