# 🚀 Como usar o Render Radar

## Instalação Local (para desenvolvimento)

```bash
# No seu projeto, instale localmente
npm install ../render-radar
```

## Configuração no projeto

### 1. Vite Config

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { renderRadarVitePlugin } from 'render-radar/vite'

export default defineConfig({
  plugins: [
    react(),
    renderRadarVitePlugin({
      enabled: true,
    }),
  ],
})
```

### 2. Main.tsx

```tsx
// main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { RenderOverlay } from 'render-radar'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <RenderOverlay />
  </StrictMode>
)
```

### 3. Em componentes

```tsx
// Método 1: Hook (recomendado)
import { useRenderDetector } from 'render-radar'

export function TestUnique1({ globalTrigger }) {
  useRenderDetector('TestUnique1')
  
  // ... resto do componente
}

// Método 2: Manual
import { trackRender } from 'render-radar'
import { useEffect } from 'react'

export function TestUnique1({ globalTrigger }) {
  useEffect(() => {
    trackRender('TestUnique1')
  }, [dependencies])
  
  // ... resto do componente
}
```

## Features do pacote

- ✅ Zero overhead em produção
- ✅ Ignora re-renders do StrictMode automaticamente  
- ✅ UI não-intrusiva
- ✅ Integração perfeita com Vite
- ✅ TypeScript nativo
- ✅ Fácil de usar