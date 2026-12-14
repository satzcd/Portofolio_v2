import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: null,
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Unexpected application error',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught an error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-dark-surface text-dark-on-surface flex items-center justify-center px-6 py-12 font-body">
          <div className="max-w-lg w-full rounded-lg bg-dark-surface-container-low/50 border border-dark-outline-variant/40 p-8 flex flex-col gap-4">
            <span className="font-mono text-mono-sm text-dark-tertiary uppercase tracking-wider">
              Recovery Mode
            </span>
            <h1 className="font-headline text-headline-md text-dark-on-surface">
              Something went wrong while loading data.
            </h1>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Please reload the page to restore the portfolio experience.
            </p>
            <div>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 rounded bg-dark-primary text-dark-on-primary font-body text-label-lg transition-colors hover:bg-dark-primary-container hover:text-dark-on-primary-container"
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
