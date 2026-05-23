import { useState, useEffect, useRef } from 'react'
import lottie from 'lottie-web'

function LottiePreview() {
  const [lottieJson, setLottieJson] = useState('')
  const [animationData, setAnimationData] = useState(null)
  const [error, setError] = useState('')
  const containerRef = useRef(null)
  const animationRef = useRef(null)

  const handleJsonChange = (e) => {
    const json = e.target.value
    setLottieJson(json)
    setError('')

    try {
      const parsed = JSON.parse(json)
      setAnimationData(parsed)
    } catch (err) {
      setError('Invalid JSON format')
      setAnimationData(null)
    }
  }

  useEffect(() => {
    if (animationData && containerRef.current) {
      if (animationRef.current) {
        animationRef.current.destroy()
      }

      animationRef.current = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        animationData: animationData,
      })

      return () => {
        if (animationRef.current) {
          animationRef.current.destroy()
        }
      }
    }
  }, [animationData])

  return (
    <div className="preview-section">
      <div className="input-section">
        <h2>Lottie Animation Preview</h2>
        <p>Paste your Lottie JSON data below</p>
        <textarea
          className="code-input"
          placeholder="Paste Lottie JSON here..."
          value={lottieJson}
          onChange={handleJsonChange}
          rows={8}
        />
        {error && <div className="error-message">{error}</div>}
        {animationData && (
          <div className="preview-area">
            <div ref={containerRef} className="lottie-container"></div>
          </div>
        )}
      </div>
    </div>
  )
}

export default LottiePreview
