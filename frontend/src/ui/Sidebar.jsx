import { Icon } from './Icon.jsx'

export function Sidebar({ activeNav, onNavigate }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#" onClick={(event) => { event.preventDefault(); onNavigate('Overview') }}>
        <span className="brand-mark"><Icon name="sparkles" size={20} /></span>
        <span className="brand-name">scout<span>.</span></span>
      </a>
      <div className="workspace-switcher">
        <span className="workspace-avatar">S</span>
        <span className="workspace-text"><b>User’s workspace</b><small>Personal space</small></span>
        <span className="switcher-dots">···</span>
      </div>
      <div className="nav-label">WORKSPACE</div>
      <nav className="side-nav" aria-label="Main navigation">
        <button className={`nav-item ${activeNav === 'Overview' ? 'active' : ''}`} onClick={() => onNavigate('Overview')}><Icon name="grid" /><span>Overview</span></button>
        <button className={`nav-item ${activeNav === 'Saved' ? 'active' : ''}`} onClick={() => onNavigate('Saved')}><Icon name="bookmark" /><span>Saved for later</span></button>
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-tip">
          <span className="tip-icon"><Icon name="sparkles" size={17} /></span>
          <b>Curiosity, meet clarity.</b>
          <p>Save the questions you want to come back to.</p>
        </div>
        <div className="sidebar-user"><span className="user-avatar">S</span><span><b>Sumit Vishnoi</b><small>Free workspace</small></span><span className="user-menu">···</span></div>
      </div>
    </aside>
  )
}
