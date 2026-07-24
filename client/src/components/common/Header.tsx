import React, { useState } from 'react'
import { Search, Heart, ShoppingBag, Bell, ChevronRight, Sparkles, LogOut, LogIn } from 'lucide-react'
import { Page } from '../../types'
import { useAuth } from '../../context/AuthContext'

interface HeaderProps {
  page: Page
  go: (page: Page) => void
  cartCount: number
  openCart: () => void
  openSearch: () => void
  message: (msg: string) => void
}

function Icon({ children, label, onClick }: { children: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button aria-label={label} onClick={onClick} className="icon-button">
      {children}
    </button>
  )
}

export const Header: React.FC<HeaderProps> = ({ page, go, cartCount, openCart, openSearch, message }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, isAuthenticated, logout } = useAuth()

  const handleLogout = () => {
    setMenuOpen(false)
    logout()
    message('Signed out successfully.')
    go('login')
  }

  return (
    <header className="nav">
      <button onClick={() => go('shop')} className="logo">
        HY<span>PE</span>
      </button>

      <div className="glass-tabs">
        <button className={page === 'shop' ? 'active' : ''} onClick={() => go('shop')}>
          Shop
        </button>
        <button className={page === 'discover' ? 'active' : ''} onClick={() => go('discover')}>
          Discover
        </button>
      </div>

      <button className="search-pill expanded" onClick={openSearch}>
        <Search size={16} />
        <span>Search products, creators, collections and guides</span>
        <kbd>⌘ K</kbd>
      </button>

      <div className="nav-actions">
        <Icon label="Wishlist" onClick={() => message('Wishlist saved — sign in to sync it.')}>
          <Heart size={19} />
        </Icon>
        <Icon label="Cart" onClick={openCart}>
          <ShoppingBag size={19} />
          {cartCount > 0 && <b className="badge">{cartCount}</b>}
        </Icon>
        <Icon label="Notifications" onClick={() => message('You’re all caught up.')}>
          <Bell size={19} />
        </Icon>

        {isAuthenticated && user ? (
          <button className="emoji-avatar-btn" title="Account Menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="emoji-avatar-icon">👤</span>
          </button>
        ) : (
          <button
            className={`button ${page === 'login' ? 'cream' : 'outline'}`}
            style={{ height: '36px', padding: '0 14px', fontSize: '12px' }}
            onClick={() => go('login')}
          >
            <LogIn size={15} style={{ marginRight: '6px' }} />
            Sign In
          </button>
        )}
      </div>

      {menuOpen && isAuthenticated && user && (
        <div className="profile-menu">
          <b>{user.name}</b>
          <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', margin: '-4px 0 10px' }}>{user.email}</p>
          
          {['My Profile', 'Orders', 'Wishlist', 'Saved Discover', 'Settings'].map((item) => (
            <button
              key={item}
              onClick={() => {
                setMenuOpen(false)
                item === 'My Profile' ? go('profile') : message(`${item} opened`)
              }}
            >
              {item}
              <ChevronRight size={15} />
            </button>
          ))}

          <button
            className="studio-card"
            onClick={() => {
              setMenuOpen(false)
              go('studio')
            }}
          >
            <Sparkles size={18} />
            <div>
              <strong>Studio</strong>
              <span>
                Create content. Sell products.
                <br />
                Manage your business.
              </span>
              <em>Open Studio →</em>
            </div>
          </button>

          <button
            onClick={handleLogout}
            style={{
              marginTop: '10px',
              padding: '10px 14px',
              width: '100%',
              borderRadius: '8px',
              background: 'rgba(255, 75, 110, 0.15)',
              border: '1px solid rgba(255, 75, 110, 0.3)',
              color: '#ff85a2',
              fontSize: '12px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
          >
            Log Out
            <LogOut size={15} />
          </button>
        </div>
      )}
    </header>
  )
}
