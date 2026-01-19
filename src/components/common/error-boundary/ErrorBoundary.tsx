import { Component, type ErrorInfo, type ReactNode } from 'react'

import { Button } from '@/components/ui'
import { PATHS } from '@/constants/paths'
import { env } from '@/lib/env'

import * as styles from './ErrorBoundary.css'

type ErrorBoundaryProps = {
  children: ReactNode
  fallback?: (error: Error, errorInfo: ErrorInfo, resetError: () => void) => ReactNode
}

type ErrorBoundaryState = {
  hasError: boolean
  error: Error | null
  errorInfo: ErrorInfo | null
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    }
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
    this.setState({
      error,
      errorInfo,
    })
  }

  resetError = (): void => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    })
  }

  render(): ReactNode {
    const { hasError, error, errorInfo } = this.state
    const { children, fallback } = this.props

    if (hasError && error && errorInfo) {
      if (fallback) {
        return fallback(error, errorInfo, this.resetError)
      }

      return (
        <div className={styles.errorContainer}>
          <div className={styles.errorCard}>
            <svg
              className={styles.errorIcon}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>

            <h1 className={styles.errorTitle}>Oops! Something went wrong</h1>

            <p className={styles.errorMessage}>
              We're sorry, but something unexpected happened. Don't worry, your data is safe. You
              can try refreshing the page or going back to the home page.
            </p>

            <div className={styles.buttonGroup}>
              <Button variant="primary" size="md" onClick={this.resetError}>
                Try Again
              </Button>
              <Button
                variant="outline"
                size="md"
                onClick={() => {
                  window.location.href = PATHS.HOME
                }}
              >
                Go Home
              </Button>
            </div>

            {env.DEV && (
              <div className={styles.errorDetails}>
                <div className={styles.errorDetailsTitle}>Error Details (Development Only):</div>
                <div className={styles.errorDetailsContent}>
                  <strong>Error:</strong> {error.toString()}
                  {'\n\n'}
                  <strong>Stack:</strong>
                  {'\n'}
                  {error.stack}
                  {'\n\n'}
                  <strong>Component Stack:</strong>
                  {'\n'}
                  {errorInfo.componentStack}
                </div>
              </div>
            )}
          </div>
        </div>
      )
    }

    return children
  }
}
