import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking connection...')

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/health/')
      .then(res => setBackendStatus(`✅ ${res.data.project} backend is ${res.data.status}`))
      .catch(() => setBackendStatus('❌ Backend not reachable'))
  }, [])

  return (
    <div style={{ padding: '60px', fontFamily: 'monospace', fontSize: '18px' }}>
      <h1>🔬 NetLens</h1>
      <p>{backendStatus}</p>
    </div>
  )
}

export default App