import './Sidebar.css'

function Sidebar({ user }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-item">
        <img src={user.avatar} alt={user.name} className="sidebar-avatar" />
        <span>{user.name}</span>
      </div>
      <div className="sidebar-item">
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
        <span>Friends</span>
      </div>
      <div className="sidebar-item">
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 7H16.5c-.8 0-1.54.5-1.85 1.26l-1.85 4.74L12 13v5h4zm-11.5 0c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S7 19.67 7 20.5 7.67 22 8.5 22zm-1-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
        </svg>
        <span>Marketplace</span>
      </div>
      <div className="sidebar-item">
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
        <span>Groups</span>
      </div>
      <div className="sidebar-item">
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
        <span>Watch</span>
      </div>
    </aside>
  )
}

export default Sidebar

