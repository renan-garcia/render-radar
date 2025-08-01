import { useEffect } from 'react'
import type { RenderAlertEventDetail, RenderDetectorOptions } from '../types'

// Detector super simples sem side effects complexos
const renderCounts = new Map<string, number>()

export function trackRender(
  componentName: string, 
  options: RenderDetectorOptions = {}
) {
  console.log(`🚀 trackRender INICIADO para: ${componentName}`) // Log adicional
  
  const { threshold = 3, excludeStrictMode = true } = options
  
  const currentCount = renderCounts.get(componentName) || 0
  const newCount = currentCount + 1
  renderCounts.set(componentName, newCount)

  // Só disparar evento para re-renders REAIS baseado no threshold
  const renderThreshold = excludeStrictMode ? threshold : 1
  
  console.log(`🔍 trackRender: ${componentName} = ${newCount} (threshold: ${renderThreshold})`)
  
  if (newCount >= renderThreshold) {
    console.log(`🚨 DISPARANDO ALERTA: ${componentName} - Re-render #${newCount}`)
    
    // Disparar evento de forma assíncrona para evitar side effects
    setTimeout(() => {
      const event = new CustomEvent('render-alert', {
        detail: {
          componentName,
          reason: `Re-render #${newCount}${excludeStrictMode ? ' (real)' : ''}`,
        } satisfies RenderAlertEventDetail,
      })
      console.log(`📡 Disparando evento render-alert para ${componentName}`)
      window.dispatchEvent(event)
    }, 0)
  }
}

// Função para limpar o histórico de renders (útil para HMR)
export function clearRenderHistory() {
  renderCounts.clear()
}

// Hook para usar no React
export function useRenderDetector(
  componentName: string,
  options?: RenderDetectorOptions
) {
  // Usar useEffect para evitar duplo tracking no StrictMode
  useEffect(() => {
    console.log(`🎯 useRenderDetector chamado para: ${componentName}`)
    
    // Sempre executar em desenvolvimento (ignorar import.meta.env.DEV)
    if (typeof window !== 'undefined') {
      console.log(`✅ Condições atendidas, chamando trackRender`)
      trackRender(componentName, options)
    } else {
      console.log(`❌ window não disponível`)
    }
  })
}