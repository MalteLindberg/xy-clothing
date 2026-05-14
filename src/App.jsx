import { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Loader from './components/Loader'
import './App.css'

const MIN_LOAD_MS = 1000

function App() {
  const [ready, setReady] = useState(false)
  const videoReady = useRef(false)
  const minElapsed = useRef(false)

  const tryReveal = () => {
    if (videoReady.current && minElapsed.current) {
      setReady(true)
    }
  }

  useEffect(() => {
    const minTimer = setTimeout(() => {
      minElapsed.current = true
      tryReveal()
    }, MIN_LOAD_MS)

    // Hard fallback in case video never fires
    const fallback = setTimeout(() => setReady(true), 8000)

    return () => {
      clearTimeout(minTimer)
      clearTimeout(fallback)
    }
  }, [])

  const handleVideoReady = () => {
    videoReady.current = true
    tryReveal()
  }

  return (
    <>
      <Loader visible={!ready} />
      <div className={`page${ready ? ' page--revealed' : ''}`}>
        <Navbar />
        <Hero onReady={handleVideoReady} />
      </div>
    </>
  )
}

export default App
