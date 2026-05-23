import { useState } from 'react'
import UnicornScene from 'unicornstudio-react'

function UnicornPreview() {
  const [projectId, setProjectId] = useState('')
  const [width, setWidth] = useState('1440px')
  const [height, setHeight] = useState('900px')
  const [scale, setScale] = useState(1)
  const [dpi, setDpi] = useState(1.5)

  return (
    <div className="preview-section">
      <div className="input-section">
        <h2>Unicorn.studio Preview</h2>
        <p>Paste your Unicorn.studio project ID below</p>
        
        <div className="input-group">
          <label>Project ID:</label>
          <input
            className="code-input"
            placeholder="e.g., x77TtUu4rGIszWtdqf2p"
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Width:</label>
          <input
            className="code-input"
            placeholder="1440px"
            value={width}
            onChange={(e) => setWidth(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Height:</label>
          <input
            className="code-input"
            placeholder="900px"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Scale:</label>
          <input
            className="code-input"
            type="number"
            step="0.1"
            placeholder="1"
            value={scale}
            onChange={(e) => setScale(parseFloat(e.target.value) || 1)}
          />
        </div>

        <div className="input-group">
          <label>DPI:</label>
          <input
            className="code-input"
            type="number"
            step="0.1"
            placeholder="1.5"
            value={dpi}
            onChange={(e) => setDpi(parseFloat(e.target.value) || 1.5)}
          />
        </div>

        {projectId && (
          <div className="preview-area">
            <UnicornScene
              projectId={projectId}
              width={width}
              height={height}
              scale={scale}
              dpi={dpi}
              sdkUrl="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.1.12/dist/unicornStudio.umd.js"
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default UnicornPreview
