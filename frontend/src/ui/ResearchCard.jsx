import { Icon } from './Icon.jsx'

const categoryColors = {
  Sustainability: 'green',
  Technology: 'purple',
  'Cities & culture': 'blue',
  Environment: 'green',
  'Health & wellness': 'pink',
  Business: 'blue',
  'Technology & ideas': 'purple',
}

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function ResearchCard({ item, onOpen, onSave, onDelete }) {
  return (
    <article className="research-card">
      <div className="card-topline">
        <span className={`category-tag ${categoryColors[item.category] || 'orange'}`}><span />{item.category}</span>
        <span className="card-date">{formatDate(item.createdAt)}</span>
      </div>
      <button className="card-title-button" onClick={onOpen}><h3>{item.title}</h3></button>
      <p className="card-summary">{item.summary}</p>
      <div className="card-footer">
        <span className="preview-status"><span className={`status-dot ${item.mode === 'live' ? 'live' : ''}`} /> {item.mode === 'live' ? 'Live report' : 'Sample preview'}</span>
        <div className="card-actions">
          <button className={`icon-button ${item.saved ? 'saved' : ''}`} onClick={onSave} aria-label={item.saved ? 'Remove from saved' : 'Save for later'} title={item.saved ? 'Remove from saved' : 'Save for later'}><Icon name="bookmark" size={16} /></button>
          <button className="icon-button delete-button" onClick={onDelete} aria-label="Delete preview" title="Delete preview"><Icon name="trash" size={16} /></button>
          <button className="open-button" onClick={onOpen}>Read preview <Icon name="arrowRight" size={15} /></button>
        </div>
      </div>
    </article>
  )
}
