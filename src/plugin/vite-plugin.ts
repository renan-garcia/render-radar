import type { Plugin } from 'vite'

export interface RenderRadarViteOptions {
  enabled?: boolean
}

export default function renderRadarVitePlugin(
  options: RenderRadarViteOptions = {}
): Plugin {
  const { enabled = true } = options

  return {
    name: 'vite:render-radar',
    apply: 'serve',
    configureServer(server) {
      if (!enabled) return

      // Limpar overlay ao reiniciar o servidor
      server.ws.on('vite:beforeFullReload', () => {
        server.ws.send({
          type: 'custom',
          event: 'render-overlay:clear',
          data: {},
        })
      })

      // Limpar overlay em hot updates
      server.ws.on('vite:beforeUpdate', () => {
        server.ws.send({
          type: 'custom',
          event: 'render-overlay:clear',
          data: {},
        })
      })
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        if (!enabled) return html

        // Injetar listener para eventos de limpeza via WebSocket
        const overlayScript = `
<script type="module">
  // Escutar eventos de limpeza via WebSocket do Render Radar
  if (typeof __viteHMRClient !== 'undefined') {
    __viteHMRClient.socket.addEventListener('message', (event) => {
      const message = JSON.parse(event.data);
      if (message.type === 'custom' && message.event === 'render-overlay:clear') {
        window.dispatchEvent(new CustomEvent('render-overlay:clear'));
      }
    });
  }
</script>`

        return html.replace('</body>', `${overlayScript}\n</body>`)
      },
    },
  }
}