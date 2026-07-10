import { useState, useEffect } from 'react'
import { getHealth } from './services/api/health'
import type { HealthResponse } from './services/api/health'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const [health, setHealth] = useState<HealthResponse | null>(null)

  useEffect(() => {
    async function loadHealth() {
      const data = await getHealth();
      setHealth(data);
    }
    loadHealth();
  }, []);

  return (
    <p>
      {health === null ? "loading" : health.status}
    </p>
  ) 
}

export default App
