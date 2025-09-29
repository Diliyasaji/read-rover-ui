import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { ErrorBoundary } from "../src/errorpage/ErrorBoundary";
import type { FC } from "react";

const Boom: FC = () => { throw new Error("boom"); };

// minimal logger shape we care about
type LoggerLike = { error: (...args: unknown[]) => void };

let consoleSpy: ReturnType<typeof vi.spyOn>;
let errorMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  
  consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
  
  errorMock = vi.fn();
  (ErrorBoundary.prototype as unknown as { logger: LoggerLike }).logger = { error: errorMock };
});

afterEach(() => {
  consoleSpy.mockRestore();
});

describe("ErrorBoundary", () => {
  it("renders FallbackUI and logs via injected logger", () => {
    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>
    );
    expect(screen.getByText(/something went wrong/i)).toBeTruthy();
    expect(errorMock).toHaveBeenCalledTimes(1);
  });
});
