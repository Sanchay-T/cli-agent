/**
 * Logout Page Component (React/TSX)
 *
 * A React component for handling user logout with a clean UI.
 * Can be used with React, Next.js, or other React-based frameworks.
 */

import { useEffect, useState } from 'react';

interface LogoutPageProps {
  /** Redirect URL after logout (default: '/login') */
  redirectUrl?: string;
  /** Whether to show the logout message */
  showMessage?: boolean;
  /** Custom logout handler */
  onLogout?: () => Promise<void>;
}

interface LogoutState {
  status: 'pending' | 'success' | 'error';
  message: string;
}

/**
 * Logout Page Component
 */
export function LogoutPage({
  redirectUrl = '/login',
  showMessage = true,
  onLogout,
}: LogoutPageProps) {
  const [state, setState] = useState<LogoutState>({
    status: 'pending',
    message: 'Logging you out...',
  });

  useEffect(() => {
    const performLogout = async () => {
      try {
        // Clear auth tokens
        if (typeof localStorage !== 'undefined') {
          localStorage.removeItem('authToken');
          localStorage.removeItem('refreshToken');
          localStorage.removeItem('userId');
        }

        if (typeof sessionStorage !== 'undefined') {
          sessionStorage.clear();
        }

        // Execute custom logout handler if provided
        if (onLogout) {
          await onLogout();
        }

        setState({
          status: 'success',
          message: 'Successfully logged out. Redirecting...',
        });

        // Redirect after 1.5 seconds
        setTimeout(() => {
          if (typeof window !== 'undefined') {
            window.location.href = redirectUrl;
          }
        }, 1500);
      } catch (error) {
        setState({
          status: 'error',
          message: 'An error occurred during logout. Please try again.',
        });
        console.error('Logout error:', error);
      }
    };

    performLogout();
  }, [redirectUrl, onLogout]);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.icon}>👋</div>
        <h1 style={styles.title}>
          {state.status === 'success' ? 'Goodbye!' : 'Logging Out'}
        </h1>
        {showMessage && <p style={styles.message}>{state.message}</p>}
        {state.status === 'pending' && (
          <div style={styles.spinner} aria-label="Loading" />
        )}
        {state.status === 'success' && (
          <div style={styles.successIcon}>✓</div>
        )}
        {state.status === 'error' && (
          <>
            <div style={styles.errorIcon}>✗</div>
            <button
              style={styles.retryButton}
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// Inline styles for standalone component
const styles: Record<string, React.CSSProperties> = {
  container: {
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    margin: 0,
    padding: '1rem',
  },
  card: {
    background: 'white',
    padding: '3rem',
    borderRadius: '1rem',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
    textAlign: 'center',
    maxWidth: '400px',
    width: '100%',
  },
  icon: {
    width: '80px',
    height: '80px',
    margin: '0 auto 1.5rem',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '2.5rem',
    lineHeight: '80px',
  },
  title: {
    fontSize: '1.75rem',
    marginBottom: '1rem',
    color: '#2d3748',
  },
  message: {
    color: '#718096',
    lineHeight: '1.6',
    marginBottom: '2rem',
  },
  spinner: {
    width: '40px',
    height: '40px',
    margin: '0 auto',
    border: '4px solid #e2e8f0',
    borderTop: '4px solid #667eea',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  successIcon: {
    fontSize: '3rem',
    color: '#48bb78',
    fontWeight: 'bold',
  },
  errorIcon: {
    fontSize: '3rem',
    color: '#f56565',
    fontWeight: 'bold',
    marginBottom: '1rem',
  },
  retryButton: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '0.75rem 2rem',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    cursor: 'pointer',
    marginTop: '1rem',
    fontWeight: '600',
    transition: 'transform 0.2s',
  },
};

// Add CSS animation for spinner
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
}

export default LogoutPage;
