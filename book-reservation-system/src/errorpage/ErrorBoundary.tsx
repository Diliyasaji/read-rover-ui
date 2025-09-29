import { Component, type ReactNode } from "react";
import ErrorPage from "./ErrorPage";

type Props = { children: ReactNode };
type State = { hasError: boolean };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown, info: unknown) {
    // keep it minimal; wire to your logger later if you like
    // e.g., import log from "../service/logger"; log.error("boundary", { error, info });
    console.error("ErrorBoundary caught:", { error, info });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container card">
          <ErrorPage />
        </div>
      );
    }
    return this.props.children;
  }
}
