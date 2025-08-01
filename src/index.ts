// Main exports
export { clearRenderHistory, trackRender, useRenderDetector } from './detector'
export { RenderOverlay } from './overlay'
export { renderRadarVitePlugin } from './plugin'

// Types
export type {
    RenderAlert, RenderAlertEventDetail,
    RenderDetectorOptions, RenderOverlayProps
} from './types'

export type { RenderRadarViteOptions } from './plugin'

// Default export for convenience
export { RenderOverlay as default } from './overlay'
