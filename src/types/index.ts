export interface RenderAlert {
  id: string
  componentName: string
  reason: string
  props?: unknown
  timestamp: number
}

export interface RenderOverlayProps {
  maxAlerts?: number
  autoHideAfter?: number
}

export interface RenderAlertEventDetail {
  componentName: string
  reason: string
  props?: unknown
}

export interface RenderDetectorOptions {
  threshold?: number
  excludeStrictMode?: boolean
  componentName?: string
}