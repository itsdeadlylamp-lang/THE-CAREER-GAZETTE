import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error interrupted this edition.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Gazette ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen paper-grain flex items-center justify-center p-6">
          <div className="broadsheet-sheet max-w-lg w-full p-8 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#5C574E] dark:text-[#A89F91] mb-2">
              Editorial Notice
            </p>
            <h1 className="font-serif text-3xl font-bold text-[#151412] dark:text-[#F4EFE6] mb-3">
              Unable to Display This Section
            </h1>
            <p className="text-sm text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed mb-6">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.href = '/';
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C53A13] text-white text-sm font-semibold hover:bg-[#A9300E] transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Return to Front Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
