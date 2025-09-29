// at top of the file
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import type { FC } from "react";

const errorSpy = vi.fn();

vi.mock("../src/service/logger/logger", () => {
  type LogLevel = "silent" | "error" | "warn" | "info" | "debug" | "trace";

  const child = { error: (): void => { errorSpy(); } };

  const log = {
    child: (scope: string) => {
      void scope;
      return child;
    },
  };

  class Logger {
    constructor(
      public scope: string = "test",
      public level: LogLevel = "debug"
    ) {}
    child(scope: string) {
      void scope;
      return child;
    }
  }

  return { default: log, log, Logger };
});

import { ErrorBoundary } from "../src/errorpage/ErrorBoundary";

const Boom: FC = () => { throw new Error("boom"); };

let consoleSpy: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  errorSpy.mockClear();
  consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  consoleSpy.mockRestore();
});

describe("ErrorBoundary", () => {
  it("renders FallbackUI and logs via child logger", () => {
    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>
    );
    expect(screen.getByText(/something went wrong/i)).toBeTruthy();
    expect(errorSpy).toHaveBeenCalledTimes(1);
  });
});
