import { Component } from 'react';
import i18n from '../../i18n.js';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught an error:', error, errorInfo);
    }
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <section className="not-found">
        <div className="window">
          <div className="window-body">
            <span className="term-line term-err">✗ {i18n.t('error.title')}</span>
            <span className="term-line term-muted">{i18n.t('error.message')}</span>
            <div className="not-found-actions">
              <a href={import.meta.env.BASE_URL} className="btn btn-primary">
                {i18n.t('error.goHome')}
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default ErrorBoundary;
