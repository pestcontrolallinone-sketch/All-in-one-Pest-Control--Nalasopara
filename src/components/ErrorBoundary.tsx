import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode | ((reset: () => void) => ReactNode);
  resetKey?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('UI boundary caught error:', error, info);
  }

  private handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      if (typeof this.props.fallback === 'function') {
        return this.props.fallback(this.handleReset);
      }
      if (this.props.fallback !== undefined) {
        return this.props.fallback;
      }
      return (
        <div className="mx-auto my-12 max-w-2xl rounded-xl border border-slate-200 bg-white p-8 text-center space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900">
            This section ran into a temporary display issue
          </h2>
          <p className="text-sm text-slate-600">
            Click below to reload this view, or call our 24/7 Nalasopara desk directly at{' '}
            <a href="tel:917250384494" className="font-semibold text-teal-700 underline tabular-nums">
              +91 7250384494
            </a>
            .
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="inline-flex min-h-10 items-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 cursor-pointer"
          >
            Reload View
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
