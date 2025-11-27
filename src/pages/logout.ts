/**
 * Logout Page Handler
 *
 * This module provides functionality for handling user logout operations.
 * It clears authentication tokens, session data, and redirects users appropriately.
 */

export interface LogoutOptions {
  /** Redirect URL after successful logout */
  redirectUrl?: string;
  /** Whether to clear all session data or just auth tokens */
  clearAllSessionData?: boolean;
  /** Callback function to execute before logout */
  onBeforeLogout?: () => void | Promise<void>;
  /** Callback function to execute after logout */
  onAfterLogout?: () => void | Promise<void>;
}

export interface LogoutResult {
  success: boolean;
  message: string;
  redirectUrl?: string;
}

/**
 * Clears authentication tokens from storage
 */
function clearAuthTokens(): void {
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem('authToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userId');
  }

  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('refreshToken');
  }
}

/**
 * Clears all session data
 */
function clearSessionData(): void {
  if (typeof localStorage !== 'undefined') {
    localStorage.clear();
  }

  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.clear();
  }
}

/**
 * Performs the logout operation
 *
 * @param options - Configuration options for the logout process
 * @returns Promise resolving to the logout result
 */
export async function handleLogout(options: LogoutOptions = {}): Promise<LogoutResult> {
  const {
    redirectUrl = '/login',
    clearAllSessionData = false,
    onBeforeLogout,
    onAfterLogout,
  } = options;

  try {
    // Execute pre-logout callback if provided
    if (onBeforeLogout) {
      await onBeforeLogout();
    }

    // Clear authentication data
    if (clearAllSessionData) {
      clearSessionData();
    } else {
      clearAuthTokens();
    }

    // Execute post-logout callback if provided
    if (onAfterLogout) {
      await onAfterLogout();
    }

    return {
      success: true,
      message: 'Successfully logged out',
      redirectUrl,
    };
  } catch (error) {
    console.error('Logout error:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to logout',
    };
  }
}

/**
 * Creates a logout page component (framework-agnostic)
 */
export function createLogoutPage() {
  return {
    title: 'Logout',
    description: 'You are being logged out...',

    /**
     * Initialize the logout page
     */
    async init(): Promise<void> {
      const result = await handleLogout({
        redirectUrl: '/login',
        clearAllSessionData: true,
        onBeforeLogout: async () => {
          console.log('Preparing to logout...');
        },
        onAfterLogout: async () => {
          console.log('Logout completed');
        },
      });

      if (result.success && result.redirectUrl) {
        // Redirect after a short delay
        setTimeout(() => {
          if (typeof window !== 'undefined') {
            window.location.href = result.redirectUrl!;
          }
        }, 1000);
      }
    },

    /**
     * Render the logout page HTML
     */
    render(): string {
      return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Logging Out</title>
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }

            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 100vh;
              color: #333;
            }

            .logout-container {
              background: white;
              padding: 3rem;
              border-radius: 1rem;
              box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
              text-align: center;
              max-width: 400px;
              width: 90%;
            }

            .logout-icon {
              width: 80px;
              height: 80px;
              margin: 0 auto 1.5rem;
              border-radius: 50%;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              display: flex;
              justify-content: center;
              align-items: center;
              font-size: 2.5rem;
            }

            h1 {
              font-size: 1.75rem;
              margin-bottom: 1rem;
              color: #2d3748;
            }

            p {
              color: #718096;
              line-height: 1.6;
              margin-bottom: 2rem;
            }

            .spinner {
              width: 40px;
              height: 40px;
              margin: 0 auto;
              border: 4px solid #e2e8f0;
              border-top: 4px solid #667eea;
              border-radius: 50%;
              animation: spin 1s linear infinite;
            }

            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }

            .message {
              margin-top: 1.5rem;
              font-size: 0.875rem;
              color: #a0aec0;
            }
          </style>
        </head>
        <body>
          <div class="logout-container">
            <div class="logout-icon">👋</div>
            <h1>Logging You Out</h1>
            <p>Please wait while we securely log you out of your account.</p>
            <div class="spinner"></div>
            <p class="message">You will be redirected to the login page shortly...</p>
          </div>
        </body>
        </html>
      `;
    },
  };
}

export default {
  handleLogout,
  createLogoutPage,
};
