import { Component, type ReactNode, type ErrorInfo } from "react";
import log, { Logger } from "../service/logger/logger";
import FallbackUI from "./FallbackUI";

type Props = { children: ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  // Create child logger when the boundary instance is created
  private logger: Logger = log.child("errorBoundary");

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown, info: ErrorInfo): void {
    this.logger.error("React error boundary caught an error", { error, info });
  }

  render() {
    if (this.state.hasError) return <FallbackUI />;
    return this.props.children;
  }
}
