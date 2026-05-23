import { useState } from 'react'
import './App.css'
import SplinePreview from './components/SplinePreview'
import LottiePreview from './components/LottiePreview'
import UnicornPreview from './components/UnicornPreview'
import JitterPreview from './components/JitterPreview'

function App() {
  const [activeTab, setActiveTab] = useState('spline')

  return (
    <div className="app">
      <header className="header">
        <h1>Animation Preview Tool</h1>
        <p>Paste JSON or code from Spline, Unicorn.studio, Lottie, or Jitter to preview</p>
      </header>

      <nav className="tabs">
        <button
          className={`tab ${activeTab === 'spline' ? 'active' : ''}`}
          onClick={() => setActiveTab('spline')}
        >
          Spline
        </button>
        <button
          className={`tab ${activeTab === 'lottie' ? 'active' : ''}`}
          onClick={() => setActiveTab('lottie')}
        >
          Lottie
        </button>
        <button
          className={`tab ${activeTab === 'unicorn' ? 'active' : ''}`}
          onClick={() => setActiveTab('unicorn')}
        >
          Unicorn.studio
        </button>
        <button
          className={`tab ${activeTab === 'jitter' ? 'active' : ''}`}
          onClick={() => setActiveTab('jitter')}
        >
          Jitter Video
        </button>
      </nav>

      <main className="preview-container">
        {activeTab === 'spline' && <SplinePreview />}
        {activeTab === 'lottie' && <LottiePreview />}
        {activeTab === 'unicorn' && <UnicornPreview />}
        {activeTab === 'jitter' && <JitterPreview />}
      </main>
    </div>
  )
}

export default App
