import { useState } from 'react'

function JitterPreview() {
  const [jitterCode, setJitterCode] = useState('')
  const [videoUrl, setVideoUrl] = useState('')

  const handleCodeChange = (e) => {
    const code = e.target.value
    setJitterCode(code)

    // Try to extract video URL from embed code
    const urlMatch = code.match(/src=["']([^"']+)["']/)
    if (urlMatch) {
      setVideoUrl(urlMatch[1])
    } else if (code.includes('jitter.video') || code.includes('jitter') || code.match(/^https?:\/\//)) {
      setVideoUrl(code.trim())
    } else {
      setVideoUrl('')
    }
  }

  return (
    <div className="preview-section">
      <div className="input-section">
        <h2>Jitter Video Preview</h2>
        <p>Paste your Jitter video embed code or URL below</p>
        <textarea
          className="code-input"
          placeholder="Paste Jitter video embed code or URL..."
          value={jitterCode}
          onChange={handleCodeChange}
          rows={4}
        />
        {videoUrl && (
          <div className="preview-area">
            <iframe
              src={videoUrl}
              className="jitter-iframe"
              allow="autoplay; fullscreen"
              allowFullScreen
              title="Jitter Video Preview"
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default JitterPreview
