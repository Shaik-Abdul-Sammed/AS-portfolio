import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      if ('fallback' in this.props) {
        return this.props.fallback;
      }
      return (
        <section className="section-rule py-16">
          <div className="container-console">
            <div
              className="rounded-[8px] border p-6"
              style={{
                borderColor: 'var(--accent-alert)',
                backgroundColor: 'var(--accent-alert-tint)',
              }}
              role="alert"
            >
              <p
                className="font-mono-telemetry mb-2 text-xs uppercase tracking-[0.06em]"
                style={{ color: 'var(--accent-alert)' }}
              >
                Module Load Interrupted
              </p>
              <p className="mb-4 text-sm" style={{ color: 'var(--text-primary)' }}>
                {this.props.fallbackMessage || 'This section failed to load. Check your connection and retry.'}
              </p>
              <button
                type="button"
                onClick={this.handleRetry}
                className="font-mono-telemetry rounded-[4px] border px-3 py-1.5 text-xs uppercase"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--text-primary)',
                }}
              >
                Retry Module
              </button>
            </div>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
