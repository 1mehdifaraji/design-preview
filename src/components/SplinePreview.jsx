import { useState } from 'react'

function SplinePreview() {
  const [splineCode, setSplineCode] = useState('')
  const [embedUrl, setEmbedUrl] = useState('')

  const handleCodeChange = (e) => {
    const code = e.target.value
    setSplineCode(code)

    // Try to extract URL from iframe embed code
    const urlMatch = code.match(/src=['"]([^'"]+)['"]/)
    if (urlMatch) {
      setEmbedUrl(urlMatch[1])
    } else if (code.includes('spline.design') || code.includes('my.spline.design')) {
      setEmbedUrl(code.trim())
    } else {
      setEmbedUrl('')
    }
  }

  return (
    <div className="preview-section">
      <div className="input-section">
        <h2>Spline Preview</h2>
        <p>Paste your Spline scene URL or iframe embed code below</p>
        <textarea
          className="code-input"
          placeholder="Paste Spline URL (e.g., https://my.spline.design/orb-WyILIzsYCc2Gxby5KlmT6I3J/) or iframe embed code..."
          value={splineCode}
          onChange={handleCodeChange}
          rows={4}
        />
        {embedUrl && (
          <div className="preview-area">
            <iframe
              src={embedUrl}
              className="spline-iframe"
              frameBorder="0"
              width="100%"
              height="100%"
              allow="autoplay; fullscreen"
              allowFullScreen
              title="Spline Preview"
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default SplinePreview
