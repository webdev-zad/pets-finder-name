"use client";

import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="flex flex-col items-center justify-center min-h-[300px] gap-4 p-8">
            <div className="text-4xl">🐾</div>
            <h2 className="text-xl font-semibold text-stone-700">
              Oops! Something went wrong
            </h2>
            <p className="text-stone-500 text-center max-w-md">
              We had trouble loading the pet names. Please try refreshing the
              page.
            </p>
            <button
              onClick={() => this.setState({ hasError: false })}
              className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 
                transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
