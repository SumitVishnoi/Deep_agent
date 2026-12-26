import { useEffect } from 'react'
import { Icon } from './Icon.jsx'

export function ReportDialog({ item, onClose, onSave }) {
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="report-dialog" role="dialog" aria-modal="true" aria-labelledby="report-title">
        <div className="dialog-top">
          <span className="dialog-brand"><span className="brand-mark"><Icon name="sparkles" size={17} /></span> scout <span className={`dialog-preview ${item.mode === 'live' ? 'live' : ''}`}>{item.mode === 'live' ? 'LIVE REPORT' : 'SAMPLE PREVIEW'}</span></span>
          <div className="dialog-actions"><button className={`icon-button ${item.saved ? 'saved' : ''}`} onClick={onSave} aria-label={item.saved ? 'Remove from saved' : 'Save for later'}><Icon name="bookmark" /></button><button className="icon-button" onClick={onClose} aria-label="Close report"><Icon name="close" /></button></div>
        </div>
        <div className="report-content">
          <div className="report-meta"><span className="category-tag orange"><span />{item.category}</span><span>{new Date(item.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span></div>
          <h2 id="report-title">{item.title}</h2>
          <p className="report-summary">{item.summary}</p>
          {item.mode !== 'live' && <div className="preview-disclaimer"><Icon name="info" size={17} /><span><b>Illustrative preview</b><br />This is sample content to demonstrate the report layout. It has not been researched or verified and includes no live sources.</span></div>}
          <div className="report-divider" />
          {item.sections.map((section, index) => (
            <section className="report-section" key={section.title}>
              <span className="section-number">0{index + 1}</span><div><h3>{section.title}</h3><p>{section.body}</p></div>
            </section>
          ))}
          {item.feedback && <div className="feedback-note"><b>Research review</b><p>{item.feedback}</p></div>}
          <div className="sources-note"><Icon name="file" size={17} /><span><b>Sources</b><br />{item.sources?.length ? <span className="source-list">{item.sources.map((source) => <a href={source.url} key={source.url} target="_blank" rel="noreferrer">{source.title || source.url}<Icon name="arrowUpRight" size={13} /></a>)}</span> : item.mode === 'live' ? 'No source URLs were returned by the search provider.' : 'Live sources will appear here when a research service is connected.'}</span></div>
        </div>
      </section>
    </div>
  )
}
