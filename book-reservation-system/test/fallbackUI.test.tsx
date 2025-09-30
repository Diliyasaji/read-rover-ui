// test/fallbackUI.test.tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import FallbackUI from "../src/errorpage/FallbackUI";

describe("FallbackUI", () => {
  it("shows friendly error text", () => {
    render(<FallbackUI />);
    expect(screen.getByText(/something went wrong/i)).toBeTruthy();
  });
});
