import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ 
      backgroundColor: '#1e293b', 
      color: 'white',             
      minHeight: '100vh',         
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'sans-serif' 
    }}>
      <h1 style={{ color: '#38bdf8' }}>My First React Project</h1>
      <p style={{ fontSize: '20px' }}>You clicked the button {count} times</p>
      
      <button 
        onClick={() => setCount(count + 1)}
        style={{ 
          backgroundColor: '#22c55e', 
          color: 'white',             
          border: 'none',
          borderRadius: '8px',
          padding: '12px 24px', 
          fontSize: '18px', 
          cursor: 'pointer',
          marginTop: '10px'
        }}
      >
        Click me (+1)
      </button>
    </div>
  )
}

export default App