# Logout Page Implementation

This directory contains a complete logout page implementation with multiple variants for different use cases.

## Files

### 1. `logout.ts`
TypeScript module with framework-agnostic logout functionality.

**Features:**
- `handleLogout()` - Core logout function with configurable options
- `createLogoutPage()` - Factory for creating logout page instances
- Clears authentication tokens from localStorage and sessionStorage
- Supports custom callbacks (before/after logout)
- Configurable redirect URLs

**Usage:**
```typescript
import { handleLogout } from './pages/logout.js';

// Simple logout
const result = await handleLogout();

// With options
const result = await handleLogout({
  redirectUrl: '/login',
  clearAllSessionData: true,
  onBeforeLogout: async () => {
    // Custom cleanup logic
  },
  onAfterLogout: async () => {
    // Track logout event
  }
});
```

### 2. `Logout.tsx`
React/TSX component for React-based applications.

**Features:**
- Automatic logout on component mount
- Built-in loading, success, and error states
- Customizable redirect URL
- Optional custom logout handler
- Inline styles (no CSS dependencies)

**Usage:**
```tsx
import LogoutPage from './pages/Logout';

function App() {
  return (
    <LogoutPage
      redirectUrl="/login"
      onLogout={async () => {
        // Optional: call your logout API
        await fetch('/api/logout', { method: 'POST' });
      }}
    />
  );
}
```

### 3. `logout.html`
Standalone HTML page with embedded JavaScript and CSS.

**Features:**
- No dependencies - works anywhere
- Automatic logout on page load
- Animated UI transitions
- Clears localStorage, sessionStorage, and cookies
- Configurable redirect delay
- Error handling with fallback link

**Usage:**
Simply serve this file or redirect users to it:
```html
<a href="/logout.html">Logout</a>
```

Or in your routing:
```javascript
// Express.js example
app.get('/logout', (req, res) => {
  res.sendFile(__dirname + '/pages/logout.html');
});
```

## Features

All implementations include:

✓ **Security**
- Clears authentication tokens
- Removes session data
- Clears cookies
- No sensitive data logging

✓ **User Experience**
- Loading spinner during logout
- Success confirmation
- Smooth animations
- Responsive design
- Mobile-friendly

✓ **Error Handling**
- Graceful error recovery
- User-friendly error messages
- Fallback navigation options

✓ **Flexibility**
- Configurable redirect URLs
- Custom logout handlers
- Extensible callbacks
- Framework-agnostic core

## Configuration

### Redirect URL
Default: `/login`

Change the redirect destination:
```typescript
// TypeScript/React
await handleLogout({ redirectUrl: '/home' });

// HTML (edit CONFIG object)
const CONFIG = {
  redirectUrl: '/home',
  redirectDelay: 2000
};
```

### Session Cleanup
Choose what to clear:
```typescript
// Clear only auth tokens
await handleLogout({ clearAllSessionData: false });

// Clear everything
await handleLogout({ clearAllSessionData: true });
```

### Timing
Adjust redirect delay in HTML version:
```javascript
const CONFIG = {
  redirectUrl: '/login',
  redirectDelay: 3000 // 3 seconds
};
```

## Integration Examples

### Next.js App Router
```typescript
// app/logout/page.tsx
import LogoutPage from '@/pages/Logout';

export default function Logout() {
  return <LogoutPage redirectUrl="/login" />;
}
```

### Express.js
```javascript
app.get('/logout', (req, res) => {
  res.sendFile(__dirname + '/pages/logout.html');
});
```

### Static Site
```html
<!-- In your navigation -->
<nav>
  <a href="/pages/logout.html">Logout</a>
</nav>
```

## API Integration

To integrate with a backend logout endpoint:

```typescript
// TypeScript/React
await handleLogout({
  onBeforeLogout: async () => {
    await fetch('/api/logout', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
  }
});
```

```javascript
// HTML (edit performLogout function)
async function performLogout() {
  // Add before clearAuthData()
  await fetch('/api/logout', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('authToken')}`
    }
  });

  const cleared = clearAuthData();
  // ... rest of function
}
```

## Styling

The logout page uses a purple gradient theme by default. To customize:

```css
/* Change gradient colors */
background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);

/* Change card styles */
.logout-container {
  background: white;
  padding: 3rem;
  border-radius: 1rem;
  /* ... customize as needed */
}
```

## Browser Support

- ✓ Chrome/Edge (latest)
- ✓ Firefox (latest)
- ✓ Safari (latest)
- ✓ Mobile browsers (iOS Safari, Chrome Mobile)

## Testing

To test the logout functionality:

1. **Manual Testing:**
   - Set auth tokens in localStorage
   - Navigate to logout page
   - Verify tokens are cleared
   - Verify redirect occurs

2. **Automated Testing:**
```typescript
import { handleLogout } from './logout';

describe('Logout', () => {
  beforeEach(() => {
    localStorage.setItem('authToken', 'test-token');
  });

  it('should clear auth tokens', async () => {
    await handleLogout();
    expect(localStorage.getItem('authToken')).toBeNull();
  });

  it('should call onBeforeLogout', async () => {
    const callback = jest.fn();
    await handleLogout({ onBeforeLogout: callback });
    expect(callback).toHaveBeenCalled();
  });
});
```

## Security Notes

- Tokens are only cleared client-side
- For complete security, also invalidate sessions server-side
- Consider implementing CSRF protection for logout endpoints
- Use HTTPS in production to protect tokens in transit

## License

This implementation is part of the ob1 project and follows the same license.
