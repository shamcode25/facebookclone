import './Header.css'

function Header({ user, onLogout }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <h1 className="logo">facebook</h1>
        </div>
        <div className="header-center">
          <div className="search-box">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
            <input type="text" placeholder="Search Facebook" />
          </div>
        </div>
        <div className="header-right">
          <div className="user-menu">
            <img src={user.avatar} alt={user.name} className="user-avatar" />
            <span className="user-name">{user.name}</span>
            <button onClick={onLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

