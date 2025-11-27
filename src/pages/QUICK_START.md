# Logout Page - Quick Start Guide

## 🚀 Get Started in 30 Seconds

### Option 1: Copy the HTML File (Easiest)

1. Copy `logout.html` to your public/static directory
2. Link to it from your app:
   ```html
   <a href="/logout.html">Logout</a>
   ```
3. Done! ✅

### Option 2: Use TypeScript Module

1. Import the function:
   ```typescript
   import { handleLogout } from './pages/logout.js';
   ```

2. Call it on logout button click:
   ```typescript
   await handleLogout();
   ```

3. Done! ✅

### Option 3: Use React Component

1. Import the component:
   ```tsx
   import LogoutPage from './pages/Logout';
   ```

2. Add to your routes:
   ```tsx
   <Route path="/logout" element={<LogoutPage />} />
   ```

3. Done! ✅

## 📁 File Structure

```
src/pages/
├── logout.html      ← Standalone HTML (no dependencies)
├── logout.ts        ← TypeScript module (framework-agnostic)
├── Logout.tsx       ← React component
├── index.ts         ← Module exports
├── example.ts       ← 10+ usage examples
├── logout.test.ts   ← Test suite (20 tests)
└── README.md        ← Full documentation
```

## 🎯 Choose Your Variant

| Variant | Best For | Dependencies |
|---------|----------|--------------|
| **logout.html** | Static sites, simple apps | None |
| **logout.ts** | TypeScript projects, any framework | None |
| **Logout.tsx** | React, Next.js, Remix apps | React only |

## 💡 Common Use Cases

### Static Website
```html
<!-- In your navbar -->
<a href="/logout.html">Sign Out</a>
```

### Express.js
```javascript
app.get('/logout', (req, res) => {
  res.sendFile(__dirname + '/public/logout.html');
});
```

### React SPA
```tsx
import { handleLogout } from './pages/logout';

function LogoutButton() {
  const handleClick = async () => {
    await handleLogout({ redirectUrl: '/login' });
  };

  return <button onClick={handleClick}>Logout</button>;
}
```

### Next.js
```tsx
// app/logout/page.tsx
import LogoutPage from '@/pages/Logout';

export default function Logout() {
  return <LogoutPage />;
}
```

## 🔧 Configuration

### Change Redirect URL
```typescript
await handleLogout({ redirectUrl: '/home' });
```

### Add API Call
```typescript
await handleLogout({
  onBeforeLogout: async () => {
    await fetch('/api/logout', { method: 'POST' });
  }
});
```

### Clear All Data
```typescript
await handleLogout({ clearAllSessionData: true });
```

## ✅ What Gets Cleared

- ✓ `authToken` from localStorage
- ✓ `refreshToken` from localStorage
- ✓ `userId` from localStorage
- ✓ All sessionStorage data
- ✓ Authentication cookies (HTML variant)

## 🧪 Testing

All functionality is tested:
```bash
npm test -- src/pages/logout.test.ts
```

Result: **20/20 tests passing** ✅

## 📚 Learn More

- **Full docs:** See `README.md`
- **Examples:** See `example.ts`
- **API reference:** See `LOGOUT_PAGE_IMPLEMENTATION.md`

## 🎨 Customization

### Colors
Edit the gradient in CSS:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Redirect Delay
In HTML variant, edit CONFIG:
```javascript
const CONFIG = {
  redirectUrl: '/login',
  redirectDelay: 2000  // milliseconds
};
```

### Styling
All variants include inline styles. Customize them directly or override with your own CSS.

## 🔒 Security Tips

1. **Always use HTTPS** in production
2. **Invalidate server sessions:**
   ```typescript
   await fetch('/api/logout', { method: 'POST' });
   ```
3. **Don't log sensitive data** - we don't, but check if you add custom code
4. **Clear cookies** - HTML variant does this automatically

## 🆘 Troubleshooting

### Redirect not working?
- Check `redirectUrl` configuration
- Verify the target URL exists
- Check browser console for errors

### Tokens not clearing?
- Verify localStorage is available
- Check token names match your app
- Look at the browser's Application tab

### Tests failing?
- Run: `npm test -- src/pages/logout.test.ts`
- Check if localStorage/sessionStorage are mocked
- Ensure async operations complete

## 📞 Need Help?

1. Check the examples: `src/pages/example.ts`
2. Read full docs: `src/pages/README.md`
3. Review implementation: `src/pages/logout.ts`

---

**Quick Start Version:** 1.0
**Last Updated:** November 27, 2024
