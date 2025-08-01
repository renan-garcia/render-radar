# 🎯 Render Radar

A lightweight React render detection tool for debugging unnecessary re-renders in your applications.

## Features

- 🚀 **Zero overhead** in production
- 🎯 **Smart detection** - ignores StrictMode double renders
- 🖼️ **Visual overlay** - non-intrusive UI for viewing render alerts
- 🔧 **Vite integration** - seamless development experience
- 📦 **TypeScript support** - fully typed API
- 🪝 **React hooks** - easy integration with existing components

## Installation

```bash
npm install render-radar
# or
yarn add render-radar  
# or
pnpm add render-radar
```

## Quick Start

### 1. Add the Vite Plugin

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { renderRadarVitePlugin } from 'render-radar/vite'

export default defineConfig({
  plugins: [
    react(),
    renderRadarVitePlugin({
      enabled: true, // only in development
    }),
  ],
})
```

### 2. Add the Overlay Component

```tsx
// main.tsx or App.tsx
import { RenderOverlay } from 'render-radar'

function App() {
  return (
    <>
      <YourApp />
      {/* Only renders in development */}
      <RenderOverlay />
    </>
  )
}
```

### 3. Track Component Renders

```tsx
// Method 1: Hook (recommended)
import { useRenderDetector } from 'render-radar'

function MyComponent() {
  useRenderDetector('MyComponent')
  
  // Your component logic...
  return <div>Hello World</div>
}

// Method 2: Manual tracking
import { trackRender } from 'render-radar'
import { useEffect } from 'react'

function MyComponent() {
  useEffect(() => {
    trackRender('MyComponent')
  })
  
  return <div>Hello World</div>
}
```

## API Reference

### Components

#### `<RenderOverlay />`

Visual component that displays render alerts.

```tsx
<RenderOverlay 
  maxAlerts={50}        // Maximum alerts to show
  autoHideAfter={5000}  // Auto-hide individual alerts after ms
/>
```

### Hooks

#### `useRenderDetector(componentName, options?)`

React hook for automatic render detection.

```tsx
useRenderDetector('ComponentName', {
  threshold: 3,           // Alert after N renders (default: 3)
  excludeStrictMode: true // Ignore StrictMode renders (default: true)
})
```

### Functions  

#### `trackRender(componentName, options?)`

Manual render tracking function.

```tsx
trackRender('ComponentName', {
  threshold: 3,
  excludeStrictMode: true
})
```

#### `clearRenderHistory()`

Clears all render counts (useful for testing).

```tsx
import { clearRenderHistory } from 'render-radar'

clearRenderHistory()
```

### Vite Plugin

#### `renderRadarVitePlugin(options?)`

Vite plugin for seamless integration.

```tsx
renderRadarVitePlugin({
  enabled: true // Enable/disable the plugin
})
```

## Advanced Usage

### Custom Threshold

```tsx
// Alert after 5 renders instead of 3
useRenderDetector('ExpensiveComponent', { 
  threshold: 5 
})
```

### Production Safety

Render Radar automatically:
- Only runs in development mode
- Adds zero overhead to production builds
- Safely handles SSR environments

## License

MIT © Renan Garcia