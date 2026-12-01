import React from 'react';

interface Props {
  children: React.ReactNode;
  name: 'diff' | 'review';
  onRetry?: () => void;
}

/** Keep a failed diff local to its card, including failures in the portaled line composer. */
export class ReviewRenderBoundary extends React.Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  private retry = () => {
    this.props.onRetry?.();
    this.setState({ failed: false });
  };

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="flex items-center gap-3 p-4 text-sm">
        <span>This {this.props.name} couldn't be displayed.</span>
        <button type="button" className="rounded border border-border px-2 py-1" onClick={this.retry}>
          Try again
        </button>
      </div>
    );
  }
}
