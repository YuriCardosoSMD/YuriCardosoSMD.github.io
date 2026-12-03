import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from './ui/Button';

interface ErrorBoundaryProps {
  title: string;
  description: string;
  reloadLabel: string;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Erro inesperado na aplicação:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex min-h-screen flex-col items-center justify-center bg-page px-6 text-center text-slate-900 dark:bg-slate-950 dark:text-white"
        >
          <h1 className="text-3xl font-black">{this.props.title}</h1>
          <p className="mt-4 max-w-md text-slate-600 dark:text-slate-300">
            {this.props.description}
          </p>
          <Button onClick={() => window.location.reload()} className="mt-6">
            {this.props.reloadLabel}
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
