// test/errorBoundary.test.tsx
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { ErrorBoundary } from "../src/errorpage/ErrorBoundary";
import log from "../src/service/logger/logger";
import type { FC } from "react";

const Boom: FC = () => { throw new Error("boom"); };

let logSpy: ReturnType<typeof vi.spyOn>;
let consoleSpy: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  logSpy = vi.spyOn(log, "error").mockImplementation(() => {});
  consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  logSpy.mockRestore();
  consoleSpy.mockRestore();
});

describe("ErrorBoundary", () => {
  it("renders FallbackUI when a child throws and logs the error", () => {
    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>
    );
    expect(screen.getByText(/something went wrong/i)).toBeTruthy();
    expect(logSpy).toHaveBeenCalledTimes(1);
  });
});
