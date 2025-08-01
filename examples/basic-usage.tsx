import { useState } from 'react'
import { RenderOverlay, useRenderDetector } from 'render-radar'

// Example component that might re-render unnecessarily
function Counter() {
  useRenderDetector('Counter')
  
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')

  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
      
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type something..."
      />
    </div>
  )
}

// Example component with expensive operations
function ExpensiveComponent({ data }: { data: any[] }) {
  useRenderDetector('ExpensiveComponent', {
    threshold: 5 // Alert after 5 renders instead of 3
  })

  // Simulate expensive calculation
  const processedData = data.map(item => ({
    ...item,
    processed: Date.now()
  }))

  return (
    <div>
      <h3>Processed {processedData.length} items</h3>
      {processedData.map((item, index) => (
        <div key={index}>{JSON.stringify(item)}</div>
      ))}
    </div>
  )
}

// Main app component
export default function App() {
  const [globalState, setGlobalState] = useState(0)
  const [data, setData] = useState([{ id: 1, value: 'test' }])

  return (
    <div>
      <h1>Render Radar Example</h1>
      
      <div>
        <p>Global State: {globalState}</p>
        <button onClick={() => setGlobalState(s => s + 1)}>
          Update Global State (causes re-renders)
        </button>
      </div>

      <Counter />
      <ExpensiveComponent data={data} />
      
      <button onClick={() => setData(d => [...d, { id: Date.now(), value: 'new' }])}>
        Add Data (causes ExpensiveComponent re-render)
      </button>

      {/* Render Radar Overlay - only shows in development */}
      <RenderOverlay 
        maxAlerts={20}
        autoHideAfter={3000}
      />
    </div>
  )
}