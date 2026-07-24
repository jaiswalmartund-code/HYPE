import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Plus, TrendingUp, Package, Eye, DollarSign, ArrowLeft, BarChart3, Video, Layers, CheckCircle2, Zap, Award, ExternalLink } from 'lucide-react'
import { StudioStatData, Product, Page } from '../types'
import { formatINR } from '../utils/formatters'
import { createProduct } from '../api/productsApi'

interface StudioPageProps {
  studioStats: StudioStatData | null
  go: (page: Page) => void
  onAddProduct: (p: Product) => void
  message: (msg: string) => void
}

type StudioTab = 'overview' | 'products' | 'stories' | 'analytics'

export const StudioPage: React.FC<StudioPageProps> = ({
  studioStats,
  go,
  onAddProduct,
  message
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>('overview')
  const [showAddModal, setShowAddModal] = useState(false)

  // Form states for launching a new product drop
  const [prodName, setProdName] = useState('')
  const [prodBrand, setProdBrand] = useState('')
  const [prodPrice, setProdPrice] = useState('14999')
  const [prodCategory, setProdCategory] = useState('Fashion')
  const [prodTag, setProdTag] = useState('Creator Drop')
  const [prodImage, setProdImage] = useState('https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85')
  const [prodDesc, setProdDesc] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleAddProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!prodName || !prodBrand || !prodPrice) {
      message('Please fill in product title, brand label, and price.')
      return
    }

    setIsSubmitting(true)
    try {
      const newProd = await createProduct({
        name: prodName,
        brand: prodBrand,
        price: parseFloat(prodPrice),
        rating: '5.0',
        category: prodCategory,
        tag: prodTag,
        image: prodImage || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85',
        description: prodDesc || 'Limited studio edition drop item.',
        inStock: true
      })

      onAddProduct(newProd)
      message(`Product Drop "${prodName}" published to HYPE catalog!`)
      setShowAddModal(false)
      setProdName('')
      setProdBrand('')
      setProdDesc('')
    } catch (err: any) {
      message(`Error launching drop: ${err.message}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="studio-page-v2">
      {/* Top Header Control Navigation */}
      <div className="studio-nav-header-v2">
        <button className="back-btn-v2" onClick={() => go('shop')}>
          <ArrowLeft size={16} /> Return to Storefront
        </button>

        <div className="studio-title-badge-v2">
          <Zap size={14} className="zap-icon" /> HYPE CREATOR STUDIO HUB
        </div>

        <button className="button cream" onClick={() => setShowAddModal(true)}>
          <Plus size={16} style={{ marginRight: '4px' }} /> Launch Product Drop
        </button>
      </div>

      {/* Futuristic Telemetry Banner */}
      <section className="studio-hero-card-v2">
        <div className="studio-hero-info-v2">
          <div className="studio-creator-chip">
            <Award size={13} /> VERIFIED CREATOR PARTNER
          </div>
          <h1>Creator Operations Dashboard</h1>
          <p>Live telemetry on sales turnover in INR, drop metrics, and audience engagement.</p>
        </div>

        <div className="studio-stats-grid-v2">
          <div className="studio-stat-box-v2">
            <span className="stat-label-v2">
              <DollarSign size={15} /> Gross Earnings
            </span>
            <strong className="stat-value-v2">₹4,85,900</strong>
            <span className="stat-trend-v2 positive">+24.5% month-over-month</span>
          </div>

          <div className="studio-stat-box-v2">
            <span className="stat-label-v2">
              <Package size={15} /> Active Catalog Items
            </span>
            <strong className="stat-value-v2">{studioStats?.productCount || 21} Drops</strong>
            <span className="stat-trend-v2 neutral">Inventory synchronized</span>
          </div>

          <div className="studio-stat-box-v2">
            <span className="stat-label-v2">
              <Eye size={15} /> Story & Reel Impressions
            </span>
            <strong className="stat-value-v2">353.2K</strong>
            <span className="stat-trend-v2 positive">+18.2% viral growth</span>
          </div>
        </div>
      </section>

      {/* Studio Navigation Sub-Tabs */}
      <section className="studio-tabs-bar-v2">
        {[
          { id: 'overview', label: 'Overview & Drop Metrics', icon: BarChart3 },
          { id: 'products', label: 'Product Drops Catalog', icon: Layers },
          { id: 'stories', label: 'Creator Stories & Reels', icon: Video },
          { id: 'analytics', label: 'Revenue Analytics', icon: TrendingUp }
        ].map((tab) => {
          const IconComp = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              className={`studio-tab-btn-v2 ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id as StudioTab)}
            >
              <IconComp size={16} />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </section>

      {/* Tab Area Content */}
      <section className="studio-content-area-v2">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div key="overview" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="studio-subtab-v2">
              <div className="subtab-header-row">
                <div>
                  <h3>Top Performing Product Drops</h3>
                  <p className="subtab-desc">Sales volume breakdown and lifetime revenue per drop in INR.</p>
                </div>
              </div>

              <div className="top-products-table-v2">
                <div className="table-header-v2">
                  <span>Product Title</span>
                  <span>Category</span>
                  <span>Price (INR)</span>
                  <span>Units Sold</span>
                  <span>Revenue Breakdown</span>
                </div>

                {[
                  { name: 'Forma Lounge Chair', cat: 'Home & living', price: 42999, units: 14, rev: 601986, progress: 85 },
                  { name: 'Object 02 Headphones', cat: 'Electronics', price: 14999, units: 48, rev: 719952, progress: 95 },
                  { name: 'Mizuno Wave Rider 10', cat: 'Fashion', price: 13999, units: 32, rev: 447968, progress: 70 },
                  { name: 'AER City Pack Pro', cat: 'Travel', price: 17999, units: 22, rev: 395978, progress: 62 }
                ].map((item, i) => (
                  <div key={i} className="table-row-v2">
                    <span className="row-title-v2">{item.name}</span>
                    <span className="row-tag-v2">{item.cat}</span>
                    <span>{formatINR(item.price)}</span>
                    <span>{item.units} units</span>
                    <div className="rev-cell-v2">
                      <strong className="rev-highlight-v2">{formatINR(item.rev)}</strong>
                      <div className="progress-bar-bg">
                        <div className="progress-bar-fill" style={{ width: `${item.progress}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'products' && (
            <motion.div key="products" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="studio-subtab-v2">
              <div className="subtab-header-row">
                <div>
                  <h3>Creator Product Catalog</h3>
                  <p className="subtab-desc">Manage existing items or configure new limited drops.</p>
                </div>
                <button className="button cream" onClick={() => setShowAddModal(true)}>
                  <Plus size={16} style={{ marginRight: '4px' }} /> Launch Drop
                </button>
              </div>

              <div className="studio-products-grid-v2">
                {[
                  { name: 'Chronograph Minimalist Watch', brand: 'Junghans', price: 89999, category: 'Timepieces', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=85' },
                  { name: 'Carry-On Hardshell Spinner', brand: 'Rimowa', price: 74999, category: 'Travel', image: 'https://images.unsplash.com/photo-1565026057447-b8899f290906?auto=format&fit=crop&w=600&q=85' },
                  { name: 'Studio Wireless Speaker System', brand: 'Bang & Olufsen', price: 64999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=85' }
                ].map((item, i) => (
                  <div key={i} className="studio-prod-card-v2">
                    <div className="studio-prod-img">
                      <img src={item.image} alt={item.name} />
                      <span className="prod-cat-badge">{item.category}</span>
                    </div>
                    <div className="prod-card-body-v2">
                      <small className="brand-label">{item.brand}</small>
                      <h4>{item.name}</h4>
                      <strong>{formatINR(item.price)}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'stories' && (
            <motion.div key="stories" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="studio-subtab-v2">
              <div className="subtab-header-row">
                <div>
                  <h3>Creator Spatial Reels & Impressions</h3>
                  <p className="subtab-desc">Short-form video content driving product acquisitions.</p>
                </div>
              </div>

              <div className="stories-studio-grid-v2">
                {[
                  { title: 'The five pieces I use every morning', views: '184K', likes: '1.4K', image: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=600&q=85' },
                  { title: 'A tiny studio, thoughtfully arranged', views: '96K', likes: '880', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=85' },
                  { title: 'My carry-on only travel system', views: '73K', likes: '640', image: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=600&q=85' }
                ].map((story, i) => (
                  <div key={i} className="studio-reel-card-v2">
                    <img src={story.image} alt={story.title} />
                    <div className="reel-card-overlay-v2">
                      <h4>{story.title}</h4>
                      <div className="reel-stats-row">
                        <span><Eye size={13} /> {story.views} views</span>
                        <span><Sparkles size={13} /> {story.likes} likes</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div key="analytics" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="studio-subtab-v2">
              <div className="subtab-header-row">
                <div>
                  <h3>Earnings & Payout Analytics</h3>
                  <p className="subtab-desc">Real-time revenue telemetry and conversion benchmarks in INR.</p>
                </div>
              </div>

              <div className="analytics-summary-box-v2">
                <div className="analytics-pill-v2">
                  <span>Net Payout (This Month)</span>
                  <strong>₹4,12,000</strong>
                  <small style={{ color: '#dceb9c' }}>Direct Deposit Ready</small>
                </div>

                <div className="analytics-pill-v2">
                  <span>Storefront Conversion Rate</span>
                  <strong>4.82%</strong>
                  <small style={{ color: 'rgba(255,255,255,0.6)' }}>Top 5% among creators</small>
                </div>

                <div className="analytics-pill-v2">
                  <span>Average Acquisition Value</span>
                  <strong>₹28,500</strong>
                  <small style={{ color: 'rgba(255,255,255,0.6)' }}>+14% higher than average</small>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Add Product Modal Overlay */}
      {showAddModal && (
        <div className="modal-backdrop-v2">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="studio-modal-card">
            <div className="modal-header-v2">
              <h2>Launch Creator Product Drop</h2>
              <button className="modal-close-btn-v2" onClick={() => setShowAddModal(false)}>✕</button>
            </div>

            <form onSubmit={handleAddProductSubmit} className="studio-form-v2">
              <div className="form-group">
                <label>Product Title</label>
                <input type="text" placeholder="e.g. Ergonomic Walnut Desk Stand" value={prodName} onChange={(e) => setProdName(e.target.value)} required />
              </div>

              <div className="form-group">
                <label>Brand / Creator Label</label>
                <input type="text" placeholder="e.g. Grovemade" value={prodBrand} onChange={(e) => setProdBrand(e.target.value)} required />
              </div>

              <div className="form-row-two">
                <div className="form-group">
                  <label>Price in INR (₹)</label>
                  <input type="number" placeholder="14999" value={prodPrice} onChange={(e) => setProdPrice(e.target.value)} required />
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <select value={prodCategory} onChange={(e) => setProdCategory(e.target.value)} className="dark-select">
                    <option value="Fashion">Fashion</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Home & living">Home & living</option>
                    <option value="Travel">Travel</option>
                    <option value="Eyewear">Eyewear</option>
                    <option value="Timepieces">Timepieces</option>
                    <option value="Workspace">Workspace</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Image URL</label>
                <input type="text" value={prodImage} onChange={(e) => setProdImage(e.target.value)} placeholder="https://..." />
              </div>

              <div className="form-group">
                <label>Drop Description</label>
                <input type="text" value={prodDesc} onChange={(e) => setProdDesc(e.target.value)} placeholder="Description..." />
              </div>

              <button type="submit" disabled={isSubmitting} className="button full cream" style={{ marginTop: '14px' }}>
                {isSubmitting ? 'Publishing Drop...' : 'Publish Product to HYPE Storefront'}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </main>
  )
}
