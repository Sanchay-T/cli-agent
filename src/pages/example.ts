/**
 * Example Usage of Logout Page
 *
 * This file demonstrates how to use the logout functionality
 * in different scenarios and frameworks.
 */

import { handleLogout, createLogoutPage } from './logout.js';

/**
 * Example 1: Basic logout
 */
export async function basicLogoutExample() {
  console.log('Example 1: Basic logout');

  const result = await handleLogout();

  if (result.success) {
    console.log('✓ Logout successful');
    console.log(`Redirect to: ${result.redirectUrl}`);
  } else {
    console.log('✗ Logout failed:', result.message);
  }
}

/**
 * Example 2: Logout with custom redirect
 */
export async function customRedirectExample() {
  console.log('Example 2: Custom redirect');

  const result = await handleLogout({
    redirectUrl: '/goodbye',
  });

  console.log(`Redirecting to: ${result.redirectUrl}`);
}

/**
 * Example 3: Logout with API integration
 */
export async function apiIntegrationExample() {
  console.log('Example 3: API integration');

  const result = await handleLogout({
    onBeforeLogout: async () => {
      // Call server-side logout endpoint
      try {
        const response = await fetch('/api/auth/logout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('authToken')}`,
          },
        });

        if (!response.ok) {
          throw new Error('Server logout failed');
        }

        console.log('✓ Server session invalidated');
      } catch (error) {
        console.error('Server logout error:', error);
        // Continue with client-side logout even if server fails
      }
    },
  });

  console.log('Logout complete:', result);
}

/**
 * Example 4: Logout with analytics tracking
 */
export async function analyticsTrackingExample() {
  console.log('Example 4: Analytics tracking');

  const result = await handleLogout({
    onBeforeLogout: async () => {
      // Track logout event
      console.log('📊 Tracking logout event...');
      // analytics.track('user_logout');
    },
    onAfterLogout: async () => {
      // Send any final analytics
      console.log('📊 Sending final analytics...');
      // analytics.flush();
    },
  });

  console.log('Logout with analytics:', result);
}

/**
 * Example 5: Logout with cleanup
 */
export async function cleanupExample() {
  console.log('Example 5: Comprehensive cleanup');

  const result = await handleLogout({
    clearAllSessionData: true,
    onBeforeLogout: async () => {
      // Close any open connections
      console.log('🔌 Closing WebSocket connections...');
      // websocket.close();

      // Cancel any pending requests
      console.log('🚫 Cancelling pending requests...');
      // abortController.abort();

      // Clear any timers
      console.log('⏰ Clearing timers...');
      // clearInterval(refreshTokenTimer);
    },
    onAfterLogout: async () => {
      // Final cleanup
      console.log('🧹 Final cleanup complete');
    },
  });

  console.log('Comprehensive logout:', result);
}

/**
 * Example 6: Error handling
 */
export async function errorHandlingExample() {
  console.log('Example 6: Error handling');

  const result = await handleLogout({
    onBeforeLogout: async () => {
      // Simulate an error
      throw new Error('Network connection failed');
    },
  });

  if (!result.success) {
    console.log('✗ Logout encountered error:', result.message);
    // Show error message to user
    // Handle gracefully - maybe try again or provide alternative
  }
}

/**
 * Example 7: Using the logout page factory
 */
export function logoutPageFactoryExample() {
  console.log('Example 7: Logout page factory');

  const logoutPage = createLogoutPage();

  console.log('Page title:', logoutPage.title);
  console.log('Page description:', logoutPage.description);

  // Initialize the logout process
  logoutPage.init().catch((error) => {
    console.error('Logout page initialization error:', error);
  });

  // Get the HTML (for server-side rendering)
  const html = logoutPage.render();
  console.log('HTML length:', html.length, 'characters');
}

/**
 * Example 8: Express.js integration
 */
export function expressIntegrationExample() {
  console.log('Example 8: Express.js integration');

  // Example Express route
  const exampleRoute = `
app.get('/logout', async (req, res) => {
  // Server-side session cleanup
  req.session.destroy((err) => {
    if (err) {
      console.error('Session destroy error:', err);
    }
  });

  // Send the logout page
  const logoutPage = createLogoutPage();
  res.send(logoutPage.render());
});
  `;

  console.log('Express route example:', exampleRoute);
}

/**
 * Example 9: Next.js integration
 */
export function nextjsIntegrationExample() {
  console.log('Example 9: Next.js integration');

  const exampleComponent = `
// pages/logout.tsx or app/logout/page.tsx
import LogoutPage from '@/pages/Logout';

export default function Logout() {
  return (
    <LogoutPage
      redirectUrl="/login"
      onLogout={async () => {
        // Call your API route
        await fetch('/api/auth/logout', {
          method: 'POST',
          credentials: 'include',
        });
      }}
    />
  );
}
  `;

  console.log('Next.js component example:', exampleComponent);
}

/**
 * Example 10: SPA (Single Page Application) integration
 */
export async function spaIntegrationExample() {
  console.log('Example 10: SPA integration');

  // In your router/navigation handler
  const navigateToLogout = async () => {
    const result = await handleLogout({
      redirectUrl: '/login',
      onBeforeLogout: async () => {
        // Clear application state
        console.log('Clearing application state...');
        // store.dispatch({ type: 'RESET_STATE' });
      },
    });

    if (result.success && result.redirectUrl) {
      // Use your router to navigate
      console.log(`Navigating to ${result.redirectUrl}`);
      // router.push(result.redirectUrl);
    }
  };

  await navigateToLogout();
}

/**
 * Run all examples
 */
export async function runAllExamples() {
  console.log('\n=== Running Logout Page Examples ===\n');

  // Note: Some examples require browser environment
  const examples = [
    basicLogoutExample,
    customRedirectExample,
    analyticsTrackingExample,
    cleanupExample,
    errorHandlingExample,
    logoutPageFactoryExample,
    expressIntegrationExample,
    nextjsIntegrationExample,
  ];

  for (const example of examples) {
    try {
      await example();
      console.log('---\n');
    } catch (error) {
      console.error('Example error:', error);
      console.log('---\n');
    }
  }
}

// Export all examples
export default {
  basicLogoutExample,
  customRedirectExample,
  apiIntegrationExample,
  analyticsTrackingExample,
  cleanupExample,
  errorHandlingExample,
  logoutPageFactoryExample,
  expressIntegrationExample,
  nextjsIntegrationExample,
  spaIntegrationExample,
  runAllExamples,
};
