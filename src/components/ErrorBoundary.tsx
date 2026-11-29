import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#f5faf6] flex items-center justify-center p-6 text-[#132a1c]">
          <div className="max-w-md w-full bg-white border border-[#cfe3d5] rounded-3xl p-8 shadow-xl text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#d9efe0] border border-[#a8d5ba] flex items-center justify-center text-[#245c3d]">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-bold">Something went wrong</h1>
            <p className="text-xs text-[#3a5a46] leading-relaxed break-words">
              {this.state.message}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#245c3d] hover:bg-[#1c4a31] text-white text-xs font-bold shadow-sm transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reload Portfolio</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
