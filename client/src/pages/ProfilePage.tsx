import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Package, Heart, Bookmark, CreditCard, MapPin, Settings, LogOut, LogIn, Trash2, Sparkles, User as UserIcon, ShieldCheck, ChevronRight, Plus, Check } from 'lucide-react'
import { UserProfileData, Page } from '../types'
import { useAuth } from '../context/AuthContext'
import { MyOrdersView } from '../components/profile/MyOrdersView'
import { formatINR } from '../utils/formatters'

interface ProfilePageProps {
  profile: UserProfileData | null
  message: (m: string) => void
  go: (page: Page) => void
}

type ProfileTab = 'orders' | 'wishlist' | 'discover' | 'payments' | 'addresses' | 'settings'

export const ProfilePage: React.FC<ProfilePageProps> = ({ profile, message, go }) => {
  const { user, isAuthenticated, logout, clearDbUsers } = useAuth()
  const [activeTab, setActiveTab] = useState<ProfileTab>('orders')

  // Interactive modal states for adding new payment / address
  const [showAddPayment, setShowAddPayment] = useState(false)
  const [showAddAddress, setShowAddAddress] = useState(false)
  const [newCardName, setNewCardName] = useState('')
  const [newCardNumber, setNewCardNumber] = useState('')
  const [newAddressLabel, setNewAddressLabel] = useState('')
  const [newAddressText, setNewAddressText] = useState('')

  const activeUser = user || profile

  const handleLogout = () => {
    logout()
    message('Signed out of account successfully.')
    go('login')
  }

  const handlePurgeUsers = async () => {
    if (window.confirm('Wipe all user details from DB for this project? This will log out all users.')) {
      try {
        await clearDbUsers()
        message('All user details wiped from the database successfully.')
        go('login')
      } catch (err: any) {
        message(`Failed to clear DB: ${err.message}`)
      }
    }
  }

  if (!isAuthenticated && !user) {
    return (
      <main className="profile-page-v2">
        <section className="profile-hero-v2 unauth-hero">
          <div className="profile-emoji-badge">
            <span>👤</span>
          </div>
          <h1>Account & Profile</h1>
          <p className="hero-subtext">
            Sign in to access your orders in INR, saved wishlist, membership privileges, and session security.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button className="button cream" onClick={() => go('login')} style={{ color: '#0b140e', fontWeight: 700 }}>
              <LogIn size={16} style={{ marginRight: '6px' }} />
              Sign In / Create Account
            </button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="profile-page-v2">
      {/* Sleek Hero Banner with Standard Profile Emoji Symbol */}
      <section className="profile-hero-v2">
        <div className="profile-hero-left">
          <div className="profile-emoji-badge">
            <span>👤</span>
          </div>

          <div className="profile-header-info">
            <div className="tier-badge-row">
              <span className="member-tier-pill">
                <Sparkles size={12} /> {activeUser?.tier || 'VIP MEMBER'}
              </span>
              <span className="member-since-pill">MEMBER SINCE {activeUser?.memberSince || '2024'}</span>
            </div>

            <h1 className="user-name-title">{activeUser?.name || 'Alex Morgan'}</h1>
            <p className="user-email-subtitle">{activeUser?.email || 'alex@hype.com'}</p>
            <p className="user-bio">{activeUser?.bio || 'Curating minimalist objects and considered interior environments.'}</p>
          </div>
        </div>

        <div className="profile-header-actions">
          <button className="button outline-glass edit-profile-btn" onClick={() => message('Profile preference settings active')}>
            <Settings size={15} /> Account Options
          </button>
          <button className="button danger-glass logout-profile-btn" onClick={handleLogout}>
            <LogOut size={15} /> Log Out
          </button>
        </div>
      </section>

      {/* Modern Telemetry Stats Bar */}
      <section className="profile-stats-bar-v2">
        <div className={`stat-card-v2 ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
          <div className="stat-icon-wrapper"><Package size={20} /></div>
          <div>
            <strong>{activeUser?.ordersCount || 3}</strong>
            <span>Orders Placed</span>
          </div>
        </div>

        <div className={`stat-card-v2 ${activeTab === 'wishlist' ? 'active' : ''}`} onClick={() => setActiveTab('wishlist')}>
          <div className="stat-icon-wrapper"><Heart size={20} /></div>
          <div>
            <strong>{activeUser?.wishlistCount || 18}</strong>
            <span>Saved Wishlist</span>
          </div>
        </div>

        <div className={`stat-card-v2 ${activeTab === 'discover' ? 'active' : ''}`} onClick={() => setActiveTab('discover')}>
          <div className="stat-icon-wrapper"><Bookmark size={20} /></div>
          <div>
            <strong>{activeUser?.savedStoriesCount || 34}</strong>
            <span>Saved Stories</span>
          </div>
        </div>

        <div className="stat-card-v2 highlight-card">
          <div className="stat-icon-wrapper"><Sparkles size={20} /></div>
          <div>
            <strong>₹48,900</strong>
            <span>Lifetime Acquisition</span>
          </div>
        </div>
      </section>

      {/* Navigation Sub-Tabs */}
      <section className="profile-tabs-bar-v2">
        {[
          { id: 'orders', label: 'My Orders', icon: Package },
          { id: 'wishlist', label: 'Wishlist', icon: Heart },
          { id: 'discover', label: 'Saved Discover', icon: Bookmark },
          { id: 'payments', label: 'Payment Methods', icon: CreditCard },
          { id: 'addresses', label: 'Addresses', icon: MapPin },
          { id: 'settings', label: 'Account Settings', icon: Settings }
        ].map((tab) => {
          const IconComponent = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              className={`profile-nav-tab-v2 ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id as ProfileTab)}
            >
              <IconComponent size={16} />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </section>

      {/* Tab Content Display */}
      <section className="profile-tab-content-area-v2">
        <AnimatePresence mode="wait">
          {activeTab === 'orders' && (
            <motion.div key="orders" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              <MyOrdersView go={go} />
            </motion.div>
          )}

          {activeTab === 'wishlist' && (
            <motion.div key="wishlist" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="subtab-container-v2">
              <div className="subtab-header-row">
                <div>
                  <h3>Saved Wishlist ({activeUser?.wishlistCount || 18} Items)</h3>
                  <p className="subtab-desc">Curated pieces reserved for your collection.</p>
                </div>
              </div>
              
              <div className="wishlist-grid-v2">
                {[
                  { name: 'Forma Lounge Chair', price: 42999, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=85', brand: 'Audo Copenhagen' },
                  { name: 'Object 02 Headphones', price: 14999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=85', brand: 'Nothing' },
                  { name: 'Mizuno Wave Rider 10', price: 13999, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=85', brand: 'Mizuno' }
                ].map((item, i) => (
                  <div key={i} className="wishlist-card-v2">
                    <div className="wishlist-img-wrapper">
                      <img src={item.image} alt={item.name} />
                      <span className="brand-chip">{item.brand}</span>
                    </div>
                    <div className="wishlist-info-v2">
                      <h4>{item.name}</h4>
                      <strong>{formatINR(item.price)}</strong>
                    </div>
                    <button className="button full cream" onClick={() => message(`${item.name} added to cart!`)}>
                      Add to Bag
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'discover' && (
            <motion.div key="discover" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="subtab-container-v2">
              <div className="subtab-header-row">
                <div>
                  <h3>Saved Discover Stories ({activeUser?.savedStoriesCount || 34})</h3>
                  <p className="subtab-desc">Spatial reels and creator impressions saved to your personal library.</p>
                </div>
              </div>
              
              <div className="stories-saved-grid-v2">
                {[
                  { title: 'The five pieces I use every morning', creator: 'Mira Saito', views: '184K', image: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=600&q=85' },
                  { title: 'A tiny studio, thoughtfully arranged', creator: 'Luka Wilde', views: '96K', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=85' }
                ].map((story, i) => (
                  <div key={i} className="saved-story-card-v2">
                    <img src={story.image} alt={story.title} />
                    <div className="story-card-gradient" />
                    <div className="saved-story-overlay-v2">
                      <span className="story-creator-pill">{story.creator}</span>
                      <h4>{story.title}</h4>
                      <small>{story.views} views</small>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'payments' && (
            <motion.div key="payments" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="subtab-container-v2">
              <div className="subtab-header-row">
                <div>
                  <h3>Saved Payment Profiles</h3>
                  <p className="subtab-desc">Encrypted 256-bit payment methods for fast INR checkout.</p>
                </div>
                <button className="button cream" onClick={() => setShowAddPayment(true)}>
                  <Plus size={16} /> Add Payment Method
                </button>
              </div>

              <div className="payment-cards-list-v2">
                <div className="payment-method-tile-v2 active-default">
                  <div className="payment-icon-badge"><CreditCard size={22} /></div>
                  <div className="tile-content">
                    <h4>HDFC Bank HYPE Signature Visa</h4>
                    <p>•••• •••• •••• 4029 · Expires 08/29</p>
                  </div>
                  <span className="default-chip-v2"><Check size={12} /> Default</span>
                </div>

                <div className="payment-method-tile-v2">
                  <div className="payment-icon-badge"><Sparkles size={22} /></div>
                  <div className="tile-content">
                    <h4>Google Pay / PhonePe UPI</h4>
                    <p>alex@okaxis · Instant 1-Click Verification</p>
                  </div>
                </div>
              </div>

              {showAddPayment && (
                <div className="inline-add-box">
                  <h4>Register New Payment Method</h4>
                  <div className="form-group" style={{ marginBottom: '12px' }}>
                    <label>Cardholder / VPA Name</label>
                    <input type="text" placeholder="e.g. Alex Morgan" value={newCardName} onChange={(e) => setNewCardName(e.target.value)} />
                  </div>
                  <div className="form-group" style={{ marginBottom: '16px' }}>
                    <label>Card Number or UPI ID</label>
                    <input type="text" placeholder="•••• •••• •••• •••• or alex@upi" value={newCardNumber} onChange={(e) => setNewCardNumber(e.target.value)} />
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button className="button cream" onClick={() => { message('New payment method saved!'); setShowAddPayment(false); setNewCardName(''); setNewCardNumber(''); }}>
                      Save Method
                    </button>
                    <button className="button outline-glass" onClick={() => setShowAddPayment(false)}>Cancel</button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'addresses' && (
            <motion.div key="addresses" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="subtab-container-v2">
              <div className="subtab-header-row">
                <div>
                  <h3>Saved Delivery Addresses</h3>
                  <p className="subtab-desc">Shipping destinations configured for swift fulfillment across India.</p>
                </div>
                <button className="button cream" onClick={() => setShowAddAddress(true)}>
                  <Plus size={16} /> Add New Address
                </button>
              </div>

              <div className="addresses-list-v2">
                <div className="address-tile-v2 active-default">
                  <div className="address-icon-badge"><MapPin size={22} /></div>
                  <div className="tile-content">
                    <h4>Primary Residence</h4>
                    <p>42 MG Road, Indiranagar, Bengaluru, KA - 560038</p>
                    <small>+91 98765 43210</small>
                  </div>
                  <span className="default-chip-v2"><Check size={12} /> Default</span>
                </div>

                <div className="address-tile-v2">
                  <div className="address-icon-badge"><MapPin size={22} /></div>
                  <div className="tile-content">
                    <h4>Studio & Design Hub</h4>
                    <p>108 Craft Layout, Koramangala 4th Block, Bengaluru, KA - 560034</p>
                    <small>+91 98765 43211</small>
                  </div>
                </div>
              </div>

              {showAddAddress && (
                <div className="inline-add-box">
                  <h4>Add New Shipping Address</h4>
                  <div className="form-group" style={{ marginBottom: '12px' }}>
                    <label>Location Label</label>
                    <input type="text" placeholder="e.g. Vacation Home / Office" value={newAddressLabel} onChange={(e) => setNewAddressLabel(e.target.value)} />
                  </div>
                  <div className="form-group" style={{ marginBottom: '16px' }}>
                    <label>Full Address Details</label>
                    <input type="text" placeholder="Street, Flat, Landmark, City, State, Pincode" value={newAddressText} onChange={(e) => setNewAddressText(e.target.value)} />
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button className="button cream" onClick={() => { message('New shipping address saved!'); setShowAddAddress(false); setNewAddressLabel(''); setNewAddressText(''); }}>
                      Save Address
                    </button>
                    <button className="button outline-glass" onClick={() => setShowAddAddress(false)}>Cancel</button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div key="settings" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="subtab-container-v2">
              <div className="subtab-header-row">
                <div>
                  <h3>Account Credentials & Security</h3>
                  <p className="subtab-desc">Manage session parameters, JWT credentials, and privacy configurations.</p>
                </div>
              </div>

              <div className="settings-options-list-v2">
                <div className="settings-item-card">
                  <div className="settings-item-header">
                    <ShieldCheck size={20} className="shield-icon" />
                    <div>
                      <h4>JWT Authentication Token</h4>
                      <p>Active secure authorization token synced with MongoDB API backend</p>
                    </div>
                  </div>
                  <span className="status-pill-active">SESSION ACTIVE</span>
                </div>

                <div className="settings-item-card">
                  <div className="settings-item-header">
                    <Settings size={20} className="shield-icon" />
                    <div>
                      <h4>Curated Drop Alerts</h4>
                      <p>Receive email notifications when new creator drops release in INR</p>
                    </div>
                  </div>
                  <button className="button outline-glass" onClick={() => message('Alert preferences synced!')}>
                    Configure
                  </button>
                </div>

                <div className="settings-item-card danger-card">
                  <div className="settings-item-header">
                    <Trash2 size={20} style={{ color: '#ff85a2' }} />
                    <div>
                      <h4 style={{ color: '#ff85a2' }}>Reset Workspace User Database</h4>
                      <p>Purge all registered user accounts, order logs, and session tokens from MongoDB Atlas</p>
                    </div>
                  </div>
                  <button className="button danger-glass" onClick={handlePurgeUsers}>
                    Purge User DB
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  )
}
