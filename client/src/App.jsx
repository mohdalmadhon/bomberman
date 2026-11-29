import { useEffect } from "react"

function App() {
  useEffect(() => {
    fetch('/api/sessions')
    .then(() => {
      const ws = new WebSocket(`ws://${location.host}/ws`)
      console.log('connected!');
    })
  })
  return <h1>My app</h1>
}

export default App
