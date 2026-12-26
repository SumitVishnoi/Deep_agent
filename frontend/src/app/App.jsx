import { useMemo, useState } from 'react'
import { useResearch } from '../hooks/useResearch.js'
import { Icon } from '../ui/Icon.jsx'
import { ReportDialog } from '../ui/ReportDialog.jsx'
import { ResearchCard } from '../ui/ResearchCard.jsx'
import { Sidebar } from '../ui/Sidebar.jsx'
import './App.css'

const suggestions = [
  { icon: 'sparkles', color: 'peach', title: 'The future of AI in education', tag: 'Technology' },
  { icon: 'leaf', color: 'mint', title: 'How cities are adapting to climate change', tag: 'Environment' },
  { icon: 'heart', color: 'lavender', title: 'The next generation of preventative health', tag: 'Healthcare' },
]

function App() {
  const { items, createResearch, toggleSaved, removeResearch, connection, error, clearError } = useResearch()
  const [activeNav, setActiveNav] = useState('Overview')
  const [query, setQuery] = useState('')
  const [search, setSearch] = useState('')
  const [selectedReport, setSelectedReport] = useState(null)
  const [creating, setCreating] = useState(false)

  const visibleItems = useMemo(() => {
    let result = items
    if (activeNav === 'Saved') result = result.filter((item) => item.saved)
    if (search.trim()) {
      const term = search.trim().toLowerCase()
      result = result.filter((item) => item.title.toLowerCase().includes(term))
    }
    return result
  }, [activeNav, items, search])

  async function startResearch(topic = query) {
    const trimmedTopic = topic.trim()
    if (!trimmedTopic || creating) return
    setCreating(true)
    try {
      const newReport = await createResearch(trimmedTopic)
      setQuery('')
      setSearch('')
      setActiveNav('Overview')
      setSelectedReport(newReport)
    } catch {
      // The hook stores the request error for the visible alert.
    } finally {
      setCreating(false)
    }
  }

  const completedCount = items.filter((item) => item.status === 'ready').length
  const savedCount = items.filter((item) => item.saved).length

  return (
    <div className="app-shell">
      <Sidebar activeNav={activeNav} onNavigate={setActiveNav} />
      <main className="main-content">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-mark"><Icon name="sparkles" /></span> <b>Scout</b></div>
          <div className="breadcrumb"><span>Workspace</span><Icon name="chevronRight" /><strong>{activeNav}</strong></div>
          <div className="topbar-actions">
            <span className={`demo-pill connection-${connection}`} title={connection === 'online' ? 'Research API and provider keys are ready' : connection === 'setup' ? 'Add provider keys to the backend .env file' : 'Start the backend API to generate live research'}><span />{connection === 'online' ? 'Research ready' : connection === 'setup' ? 'API needs keys' : connection === 'checking' ? 'Connecting…' : 'API offline'}</span>
            <button className="avatar-button" aria-label="Profile">S</button>
          </div>
        </header>

        <div className="page-wrap">
          {error && <div className="api-error" role="alert"><Icon name="info" /><span><b>Couldn’t create your report.</b> {error}</span><button className="icon-button" onClick={clearError} aria-label="Dismiss error"><Icon name="close" size={16} /></button></div>}
          {activeNav !== 'Saved' && (
            <section className="welcome-row">
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> YOUR RESEARCH SPACE</div>
                <h1>Good morning <span className="wave">✳</span></h1>
                <p className="welcome-copy">Curiosity looks good on you. What are we exploring today?</p>
              </div>
              <div className="date-chip"><Icon name="calendar" /> {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
            </section>
          )}

          {activeNav !== 'Saved' && (
            <section className="research-hero">
              <div className="hero-copy">
                <div className="hero-kicker"><span className="hero-kicker-icon"><Icon name="sparkles" /></span> YOUR AI RESEARCH PARTNER</div>
                <h2>Big questions.<br /><span>Clear answers.</span></h2>
                <p>Turn any topic into a thoughtful, structured research report. Start with a question and see where it takes you.</p>
                <form className="research-form" onSubmit={(event) => { event.preventDefault(); startResearch() }}>
                  <Icon name="search" />
                  <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="What would you like to research?" aria-label="Research topic" maxLength={240} />
                  <button type="submit" disabled={!query.trim() || creating}>{creating ? <><span className="button-spinner" /> Exploring</> : <>Explore <Icon name="arrowRight" /></>}</button>
                </form>
                <div className="hero-footnote"><Icon name="info" />{connection === 'online' ? 'Live research is ready · reports are saved in this browser' : connection === 'setup' ? 'Add Google and Tavily keys to the backend .env file' : 'Start the backend API to generate live, source-backed reports'}</div>
              </div>
              <div className="hero-visual" aria-hidden="true">
                <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
                <div className="visual-sun"><Icon name="sparkles" /></div>
                <div className="float-card float-card-top"><span className="float-icon"><Icon name="search" /></span><span><b>Explore a topic</b><small>Find useful perspectives</small></span></div>
                <div className="float-card float-card-bottom"><span className="float-icon orange"><Icon name="file" /></span><span><b>Get the big picture</b><small>Organized, at a glance</small></span><Icon name="checkCircle" /></div>
                <span className="visual-dot dot-one" /><span className="visual-dot dot-two" /><span className="visual-dot dot-three" />
              </div>
            </section>
          )}

          {activeNav !== 'Saved' && (
            <section className="suggestion-row" aria-label="Suggested research topics">
              <span className="suggestion-label">A little inspiration</span>
              <div className="suggestion-items">
                {suggestions.map((suggestion) => (
                  <button className="suggestion-chip" key={suggestion.title} onClick={() => startResearch(suggestion.title)} disabled={creating}>
                    <span className={`suggestion-icon ${suggestion.color}`}><Icon name={suggestion.icon} /></span>
                    <span>{suggestion.title}</span><Icon name="arrowUpRight" />
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className="stats-row" aria-label="Research overview">
            <div className="stat-card"><span className="stat-icon stat-orange"><Icon name="file" /></span><span className="stat-label">Total explorations</span><strong>{items.length.toString().padStart(2, '0')}</strong><span className="stat-caption">Topics in your space</span></div>
            <div className="stat-card"><span className="stat-icon stat-green"><Icon name="checkCircle" /></span><span className="stat-label">Ready to read</span><strong>{completedCount.toString().padStart(2, '0')}</strong><span className="stat-caption">Reports and previews</span></div>
            <div className="stat-card"><span className="stat-icon stat-purple"><Icon name="bookmark" /></span><span className="stat-label">Saved for later</span><strong>{savedCount.toString().padStart(2, '0')}</strong><span className="stat-caption">In your reading list</span></div>
            <div className="stat-note"><span className="note-sparkle"><Icon name="sparkles" /></span><div><b>{connection === 'online' ? 'Research is connected' : connection === 'setup' ? 'Finish provider setup' : 'Your reports are saved locally'}</b><p>{connection === 'online' ? 'New explorations use your configured search and AI providers.' : connection === 'setup' ? 'Add GOOGLE_API_KEY and TAVILY_API_KEY to the root .env file.' : 'Saved previews stay in this browser. Start the API for live, sourced research.'}</p></div></div>
          </section>

          <section className="library-section">
            <div className="section-heading">
              <div><div className="eyebrow"><span className="eyebrow-line" /> YOUR LIBRARY</div><h2>{activeNav === 'Saved' ? 'Saved for later' : 'Recent explorations'} <span className="count-badge">{visibleItems.length}</span></h2></div>
              <div className="library-tools">
                <label className="library-search"><Icon name="search" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search topics..." aria-label="Search topics" /></label>
                <button className="filter-button" onClick={() => setActiveNav(activeNav === 'Saved' ? 'Overview' : 'Saved')}><Icon name={activeNav === 'Saved' ? 'grid' : 'bookmark'} /> {activeNav === 'Saved' ? 'All topics' : 'Saved'}</button>
              </div>
            </div>
            {visibleItems.length ? (
              <div className="research-grid">
                {visibleItems.map((item) => <ResearchCard key={item.id} item={item} onOpen={() => setSelectedReport(item)} onSave={() => toggleSaved(item.id)} onDelete={() => removeResearch(item.id)} />)}
              </div>
            ) : (
              <div className="empty-state"><span className="empty-icon"><Icon name={activeNav === 'Saved' ? 'bookmark' : 'search'} /></span><h3>{activeNav === 'Saved' ? 'Nothing saved just yet' : 'No explorations found'}</h3><p>{activeNav === 'Saved' ? 'Save a topic from your library and it will be waiting here.' : 'Try a different search, or start exploring a new topic.'}</p>{activeNav === 'Saved' && <button className="text-button" onClick={() => setActiveNav('Overview')}>Browse your library <Icon name="arrowRight" /></button>}</div>
            )}
          </section>
          <footer className="page-footer"><span>Made for the endlessly curious <span className="footer-heart">♥</span></span><span>SCOUT · RESEARCH PREVIEW</span></footer>
        </div>
      </main>
      {selectedReport && <ReportDialog item={selectedReport} onClose={() => setSelectedReport(null)} onSave={() => { toggleSaved(selectedReport.id); setSelectedReport({ ...selectedReport, saved: !selectedReport.saved }) }} />}
    </div>
  )
}

export default App
