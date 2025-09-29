// src/errorpage/ErrorBoundary.tsx
import { Component, type ReactNode, type ErrorInfo } from "react";
import log from "../service/logger/logger";
import FallbackUI from "./FallbackUI";

type Props = { children: ReactNode };
type State = { hasError: boolean };

const elog = log.child("errorBoundary");

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown, info: ErrorInfo): void {
    elog.error("React error boundary caught an error", { error, info });
  }

  render() {
    if (this.state.hasError) {
      return <FallbackUI />;
    }
    return this.props.children;
  }
}
