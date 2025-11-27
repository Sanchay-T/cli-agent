/**
 * Tests for Logout Page Functionality
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { handleLogout } from './logout.js';

// Mock localStorage and sessionStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

const sessionStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

describe('Logout Functionality', () => {
  beforeEach(() => {
    // Setup
    global.localStorage = localStorageMock as any;
    global.sessionStorage = sessionStorageMock as any;

    // Set some test tokens
    localStorage.setItem('authToken', 'test-auth-token');
    localStorage.setItem('refreshToken', 'test-refresh-token');
    localStorage.setItem('userId', '12345');
    sessionStorage.setItem('authToken', 'session-auth-token');
  });

  afterEach(() => {
    // Cleanup
    localStorage.clear();
    sessionStorage.clear();
  });

  describe('handleLogout', () => {
    it('should successfully logout and return success result', async () => {
      const result = await handleLogout();

      expect(result.success).toBe(true);
      expect(result.message).toBe('Successfully logged out');
      expect(result.redirectUrl).toBe('/login');
    });

    it('should clear auth tokens from localStorage', async () => {
      await handleLogout();

      expect(localStorage.getItem('authToken')).toBeNull();
      expect(localStorage.getItem('refreshToken')).toBeNull();
      expect(localStorage.getItem('userId')).toBeNull();
    });

    it('should clear auth tokens from sessionStorage', async () => {
      await handleLogout();

      expect(sessionStorage.getItem('authToken')).toBeNull();
    });

    it('should use custom redirect URL', async () => {
      const result = await handleLogout({ redirectUrl: '/home' });

      expect(result.redirectUrl).toBe('/home');
    });

    it('should clear all session data when option is enabled', async () => {
      localStorage.setItem('otherData', 'some-value');

      await handleLogout({ clearAllSessionData: true });

      expect(localStorage.getItem('otherData')).toBeNull();
      expect(localStorage.getItem('authToken')).toBeNull();
    });

    it('should preserve non-auth data when clearAllSessionData is false', async () => {
      localStorage.setItem('theme', 'dark');

      await handleLogout({ clearAllSessionData: false });

      expect(localStorage.getItem('theme')).toBe('dark');
      expect(localStorage.getItem('authToken')).toBeNull();
    });

    it('should call onBeforeLogout callback', async () => {
      const callback = vi.fn();

      await handleLogout({ onBeforeLogout: callback });

      expect(callback).toHaveBeenCalledTimes(1);
    });

    it('should call onAfterLogout callback', async () => {
      const callback = vi.fn();

      await handleLogout({ onAfterLogout: callback });

      expect(callback).toHaveBeenCalledTimes(1);
    });

    it('should call callbacks in correct order', async () => {
      const callOrder: string[] = [];

      await handleLogout({
        onBeforeLogout: async () => {
          callOrder.push('before');
        },
        onAfterLogout: async () => {
          callOrder.push('after');
        },
      });

      expect(callOrder).toEqual(['before', 'after']);
    });

    it('should handle async callbacks', async () => {
      let value = 0;

      await handleLogout({
        onBeforeLogout: async () => {
          await new Promise((resolve) => setTimeout(resolve, 10));
          value = 1;
        },
      });

      expect(value).toBe(1);
    });

    it('should handle errors gracefully', async () => {
      const errorMessage = 'Network error';

      const result = await handleLogout({
        onBeforeLogout: async () => {
          throw new Error(errorMessage);
        },
      });

      expect(result.success).toBe(false);
      expect(result.message).toBe(errorMessage);
    });

    it('should handle non-Error exceptions', async () => {
      const result = await handleLogout({
        onBeforeLogout: async () => {
          throw 'String error';
        },
      });

      expect(result.success).toBe(false);
      expect(result.message).toBe('Failed to logout');
    });
  });

  describe('Edge Cases', () => {
    it('should handle missing localStorage gracefully', async () => {
      const originalLocalStorage = global.localStorage;
      // @ts-ignore
      global.localStorage = undefined;

      const result = await handleLogout();

      expect(result.success).toBe(true);

      global.localStorage = originalLocalStorage;
    });

    it('should handle missing sessionStorage gracefully', async () => {
      const originalSessionStorage = global.sessionStorage;
      // @ts-ignore
      global.sessionStorage = undefined;

      const result = await handleLogout();

      expect(result.success).toBe(true);

      global.sessionStorage = originalSessionStorage;
    });

    it('should handle empty storage', async () => {
      localStorage.clear();
      sessionStorage.clear();

      const result = await handleLogout();

      expect(result.success).toBe(true);
    });

    it('should work with no options provided', async () => {
      const result = await handleLogout();

      expect(result.success).toBe(true);
      expect(result.redirectUrl).toBe('/login');
    });

    it('should work with partial options', async () => {
      const result = await handleLogout({
        redirectUrl: '/custom',
      });

      expect(result.success).toBe(true);
      expect(result.redirectUrl).toBe('/custom');
    });
  });

  describe('Integration Scenarios', () => {
    it('should handle API logout integration', async () => {
      let apiCalled = false;

      const result = await handleLogout({
        onBeforeLogout: async () => {
          // Simulate API call
          apiCalled = true;
        },
      });

      expect(result.success).toBe(true);
      expect(apiCalled).toBe(true);
    });

    it('should handle analytics tracking', async () => {
      let eventTracked = false;

      await handleLogout({
        onAfterLogout: async () => {
          // Simulate analytics event
          eventTracked = true;
        },
      });

      expect(eventTracked).toBe(true);
    });

    it('should handle cleanup of multiple storage keys', async () => {
      // Setup multiple auth-related keys
      localStorage.setItem('authToken', 'token1');
      localStorage.setItem('refreshToken', 'token2');
      localStorage.setItem('userId', 'user1');
      sessionStorage.setItem('authToken', 'session-token');
      sessionStorage.setItem('refreshToken', 'session-refresh');

      await handleLogout();

      // Verify all auth tokens are cleared
      expect(localStorage.getItem('authToken')).toBeNull();
      expect(localStorage.getItem('refreshToken')).toBeNull();
      expect(localStorage.getItem('userId')).toBeNull();
      expect(sessionStorage.getItem('authToken')).toBeNull();
      expect(sessionStorage.getItem('refreshToken')).toBeNull();
    });
  });
});
