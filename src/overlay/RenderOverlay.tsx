import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type {
    RenderAlert,
    RenderAlertEventDetail,
    RenderOverlayProps,
} from '../types'

export default function RenderOverlay({
  maxAlerts = 50,
  autoHideAfter = 5000,
}: RenderOverlayProps = {}) {
  console.log('🎨 RenderOverlay sendo montado!')
  
  const [alerts, setAlerts] = useState<RenderAlert[]>([])
  const [isVisible, setIsVisible] = useState(false)
  const [totalCount, setTotalCount] = useState(0)

  const addAlert = useCallback(
    (event: Event) => {
      console.log('🎯 RenderOverlay recebeu evento:', event)
      
      const customEvent = event as CustomEvent<RenderAlertEventDetail>
      const detail = customEvent.detail

      if (!detail) {
        console.log('❌ Evento sem detail')
        return
      }

      console.log('✅ Processando evento para:', detail.componentName)

      const newAlert: RenderAlert = {
        id: `${Date.now()}-${Math.random()}`,
        componentName: detail.componentName || 'Unknown Component',
        reason: detail.reason || 'Unknown reason',
        props: detail.props,
        timestamp: Date.now(),
      }

                        setAlerts(prevAlerts => {
                    const updatedAlerts = [newAlert, ...prevAlerts].slice(0, maxAlerts)
                    console.log(`📊 Alertas atualizados: ${updatedAlerts.length} alertas`)
                    return updatedAlerts
                  })
                  setTotalCount(prevCount => {
                    const newCount = prevCount + 1
                    console.log(`📈 Total de alertas: ${newCount}`)
                    return newCount
                  })
                  setIsVisible(true)
                  console.log('👁️ Overlay marcado como visível!')

      if (autoHideAfter > 0) {
        setTimeout(() => {
          setAlerts(prevAlerts =>
            prevAlerts.filter(alert => alert.id !== newAlert.id)
          )
        }, autoHideAfter)
      }
    },
    [maxAlerts, autoHideAfter]
  )

  const clearAlerts = useCallback(() => {
    setAlerts([])
    setTotalCount(0)
    setIsVisible(false)
  }, [])

  const toggleVisibility = useCallback(() => {
    setIsVisible(prev => !prev)
  }, [])

  useEffect(() => {
    // ✅ Limpar alertas antigos ao montar (útil para HMR)
    clearAlerts()

    // Criar o container do overlay se não existir
    if (!document.getElementById('render-overlay-root')) {
      const overlayContainer = document.createElement('div')
      overlayContainer.id = 'render-overlay-root'
      document.body.appendChild(overlayContainer)
    }

    window.addEventListener('render-alert', addAlert)
    window.addEventListener('render-overlay:clear', clearAlerts)

    return () => {
      window.removeEventListener('render-alert', addAlert)
      window.removeEventListener('render-overlay:clear', clearAlerts)
    }
  }, [addAlert, clearAlerts])

  // Renderizar no portal
  let overlayRoot = document.getElementById('render-overlay-root')

  if (!overlayRoot) {
    overlayRoot = document.createElement('div')
    overlayRoot.id = 'render-overlay-root'
    document.body.appendChild(overlayRoot)
  }

  // Sempre renderizar (removendo verificação de DEV)
  console.log(`🎭 Renderizando overlay: isVisible=${isVisible}, alerts=${alerts.length}, totalCount=${totalCount}`)
  
  return createPortal(
    <>
      {/* Badge contador */}
      {totalCount > 0 && (
        <div
          onClick={toggleVisibility}
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            backgroundColor: '#ef4444',
            color: 'white',
            borderRadius: '50%',
            width: '48px',
            height: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
            zIndex: 9999,
            transition: 'all 0.2s ease',
            userSelect: 'none',
          }}
          title={`${totalCount} re-renders detectados. Clique para ${isVisible ? 'ocultar' : 'mostrar'} detalhes.`}
        >
          {totalCount}
        </div>
      )}

      {/* Lista de alertas */}
      {isVisible && alerts.length > 0 && (
        <div
          style={{
            position: 'fixed',
            bottom: '80px',
            right: '20px',
            backgroundColor: 'white',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            padding: '16px',
            maxWidth: '400px',
            maxHeight: '300px',
            overflowY: 'auto',
            zIndex: 9998,
            fontSize: '14px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '12px',
              borderBottom: '1px solid #e5e7eb',
              paddingBottom: '8px',
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: '16px',
                fontWeight: 'bold',
                color: '#374151',
              }}
            >
              Re-renders Detectados
            </h3>
            <button
              onClick={clearAlerts}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '12px',
                color: '#6b7280',
                padding: '4px 8px',
                borderRadius: '4px',
              }}
              title="Limpar todos os alertas"
            >
              Limpar
            </button>
          </div>

          {alerts.map(currentAlert => (
            <div
              key={currentAlert.id}
              style={{
                padding: '8px',
                marginBottom: '8px',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '4px',
              }}
            >
              <div
                style={{
                  fontWeight: 'bold',
                  color: '#dc2626',
                  marginBottom: '4px',
                }}
              >
                {currentAlert.componentName}
              </div>
              <div
                style={{
                  fontSize: '12px',
                  color: '#6b7280',
                  marginBottom: '4px',
                }}
              >
                {currentAlert.reason}
              </div>
              <div style={{ fontSize: '11px', color: '#9ca3af' }}>
                {new Date(currentAlert.timestamp).toLocaleTimeString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </>,
    overlayRoot
  )
}