import { describe, it, expect, vi } from "vitest";
import { Logger } from "../src/service/logger/logger"; // ← correct path from /test

describe("Logger", () => {
  it("does not log info when level is 'warn'", () => {
    const spy = vi.spyOn(console, "info").mockImplementation(() => {});
    const log = new Logger("test", "warn");
    log.info("hello");
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
