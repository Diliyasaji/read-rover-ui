declare global {
  interface ImportMetaEnv {
    readonly VITE_LOG_LEVEL?: "silent" | "error" | "warn" | "info" | "debug" | "trace";
  }
  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
  interface Window {
    log: Logger;
    __LOG_LEVEL__?: LogLevel;
  }
}
export {};

export type LogLevel = "silent" | "error" | "warn" | "info" | "debug" | "trace";

const LEVELS: Record<LogLevel, number> = {
  silent: 0,
  error: 1,
  warn: 2,
  info: 3,
  debug: 4,
  trace: 5,
};

function resolveRuntimeLevel(): LogLevel | undefined {
  if (typeof window !== "undefined") {
    const lvl = window.__LOG_LEVEL__;
    return lvl;
  }
  return undefined;
}

function resolveEnvLevel(): LogLevel | undefined {
  try {

    return import.meta.env?.VITE_LOG_LEVEL as LogLevel | undefined;
  } catch {
    return undefined;
  }
}

const defaultLevel: LogLevel =
  resolveEnvLevel() ?? resolveRuntimeLevel() ?? "info";

export class Logger {
  private level: LogLevel;
  private scope: string;

  constructor(scope = "app", level: LogLevel = defaultLevel) {
    this.scope = scope;
    this.level = level;
  }

  setLevel(level: LogLevel) {
    this.level = level;
  }

  child(scope: string) {
    return new Logger(`${this.scope}:${scope}`, this.level);
  }

  private enabled(level: LogLevel) {
    return LEVELS[level] <= LEVELS[this.level];
  }

  private fmt(args: unknown[]) {
    const ts = new Date().toISOString();
    return [`[${ts}] [${this.scope}]`, ...args];
  }

  error(...args: unknown[]) {
    if (this.enabled("error")) console.error(...this.fmt(args));
  }
  warn(...args: unknown[]) {
    if (this.enabled("warn")) console.warn(...this.fmt(args));
  }
  info(...args: unknown[]) {
    if (this.enabled("info")) console.info(...this.fmt(args));
  }
  debug(...args: unknown[]) {
    if (this.enabled("debug")) console.debug(...this.fmt(args));
  }
  trace(...args: unknown[]) {
    if (this.enabled("trace")) console.debug(...this.fmt(args));
  }

  startTimer(label: string) {
    const now =
      typeof performance !== "undefined" && typeof performance.now === "function"
        ? () => performance.now()
        : () => Date.now();

    const t0 = now();
    return {
      end: () => {
        const ms = Math.max(0, now() - t0).toFixed(1);
        this.info(`${label} completed in ${ms}ms`);
      },
    };
  }
}

export const log = new Logger("ui", defaultLevel);


if (typeof window !== "undefined") {
  window.log = log;
}

export default log;
