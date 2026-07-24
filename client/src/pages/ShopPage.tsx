import React, { useState, useRef } from 'react'
import { ChevronRight, ChevronLeft, Sparkles, Check, Filter, Search, ArrowUpDown, ArrowRight } from 'lucide-react'
import { Product, Story, Collection, Page, CategoryItem, GuideItem } from '../types'
import { ProductCard } from '../components/product/ProductCard'
import { Footer } from '../components/common/Footer'
import { formatINR } from '../utils/formatters'

interface ShopPageProps {
  products: Product[]
  collections: Collection[]
  stories: Story[]
  categories: CategoryItem[]
  guides: GuideItem[]
  go: (p: Page) => void
  onSelectProduct: (p: Product) => void
  onSelectCategory: (catKey: string) => void
  add: (p: Product) => void
  message: (m: string) => void
}

function Title({ label, title, action, onClick }: { label: string; title: string; action: string; onClick: () => void }) {
  return (
    <div className="section-title">
      <div>
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>
      </div>
      <button onClick={onClick}>
        {action} <ChevronRight size={16} />
      </button>
    </div>
  )
}

export const ShopPage: React.FC<ShopPageProps> = ({
  products,
  collections,
  stories,
  categories,
  guides,
  go,
  onSelectProduct,
  onSelectCategory,
  add,
  message
}) => {
  const categorySliderRef = useRef<HTMLDivElement>(null)

  // Scroll Left / Right Toggle Handler for Category Cards
  const handleScrollCategory = (direction: 'left' | 'right') => {
    if (categorySliderRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340
      categorySliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  // Amazon/Flipkart style Category Click: Redirect to dedicated Category Page
  const handleCategoryClick = (categoryName: string, categoryKey?: string) => {
    const key = categoryKey || categoryName
    onSelectCategory(key)
    message(`Opened ${categoryName} department`)
    go('category')
  }

  // Shop Homepage shows top 8 Trendy & Featured Drops
  const trendyProducts = products.slice(0, 8)

  return (
    <main>
      {/* 1. HERO BANNER */}
      <section className="hero">
        <img
          src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1800&q=90"
          alt="Hero background"
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1800&q=90'
          }}
        />
        <div className="hero-copy">
          <p className="eyebrow">THE CURATED EDIT · 2026</p>
          <h1>
            Objects for a<br />
            <i>well-lived</i> life.
          </h1>
          <p>Discover considered pieces in INR (₹) through the people and stories you trust.</p>
          <div>
            <button
              className="button light"
              onClick={() => document.getElementById('category-panel')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Departments <ChevronRight size={17} />
            </button>
            <button className="text-button" onClick={() => go('discover')}>
              Explore Discover ↗
            </button>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY DEPARTMENTS (AMAZON / FLIPKART STYLE DIRECT ROUTING) */}
      <section id="category-panel" className="category-panel-section">
        <div className="category-panel-header">
          <div>
            <p className="eyebrow">CURATED DEPARTMENTS</p>
            <h2>Explore by Category</h2>
          </div>

          <div className="category-toggle-controls">
            <button
              className="toggle-scroll-btn"
              onClick={() => handleScrollCategory('left')}
              title="Scroll Left"
              aria-label="Previous categories"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              className="toggle-scroll-btn"
              onClick={() => handleScrollCategory('right')}
              title="Scroll Right"
              aria-label="Next categories"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Scrollable Category Grid */}
        <div className="category-grid scrollable-category-row" ref={categorySliderRef}>
          {/* All Departments Card */}
          <div
            className="category-card"
            onClick={() => handleCategoryClick('All Products', 'All')}
          >
            <div className="category-card-bg">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=85"
                alt="All Products"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=85'
                }}
              />
              <div className="category-card-overlay" />
            </div>
            <div className="category-card-content">
              <span className="category-badge">
                <Sparkles size={12} /> {products.length} Items
              </span>
              <h3>All Collections</h3>
              <p>View full catalog page →</p>
            </div>
          </div>

          {/* Dynamic Category Cards */}
          {categories
            .filter((cat) => cat.categoryKey !== 'All' && cat.name !== 'All Products' && cat.name !== 'All')
            .map((cat) => {
              const key = cat.categoryKey || cat.name
              const matchingCount = products.filter((p) => {
                const pCat = p.category?.toLowerCase() || ''
                const target = key.toLowerCase()
                return pCat.includes(target) || target.includes(pCat)
              }).length

              return (
                <div
                  key={cat._id || cat.name}
                  className="category-card"
                  onClick={() => handleCategoryClick(cat.name, key)}
                >
                  <div className="category-card-bg">
                    <img
                      src={cat.image || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=85'}
                      alt={cat.name}
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=85'
                      }}
                    />
                    <div className="category-card-overlay" />
                  </div>
                  <div className="category-card-content">
                    <span className="category-badge">
                      {matchingCount > 0 ? `${matchingCount} Items` : 'Featured'}
                    </span>
                    <h3>{cat.name}</h3>
                    <p>{cat.tagline || 'View category storefront →'}</p>
                  </div>
                </div>
              )
            })}
        </div>
      </section>

      {/* 3. CURATED COLLECTIONS */}
      {collections.length > 0 && (
        <>
          <Title
            label="THE HYPE EDIT"
            title="Collections with a point of view"
            action="See all collections"
            onClick={() => message('All collections opened')}
          />
          <section className="collections">
            {collections.map((item) => (
              <article
                className="collection"
                key={item._id || item.title}
                onClick={() => message(`${item.title} collection opened`)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85'
                  }}
                />
                <div>
                  <p>{item.subtitle}</p>
                  <h2>{item.title}</h2>
                  <button>Explore ↗</button>
                </div>
              </article>
            ))}
          </section>
        </>
      )}

      {/* 4. DISCOVER STORIES */}
      {stories.length > 0 && (
        <>
          <Title
            label="DISCOVER"
            title="Seen in good company"
            action="View all stories"
            onClick={() => go('discover')}
          />
          <section className="story-row">
            {stories.map((story) => (
              <article className="story-card" key={story._id || story.creator} onClick={() => go('discover')}>
                <img
                  src={story.image}
                  alt={story.product}
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=700&q=85'
                  }}
                />
                <span className="play">▶</span>
                <div className="story-meta">
                  <img
                    src={story.avatar}
                    alt={story.creator}
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
                    }}
                  />
                  <div>
                    <small>
                      {story.creator} · {story.views} views
                    </small>
                    <b>{story.product}</b>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </>
      )}

      {/* 5. TRENDING DROPS & MOST WANTED (HOMEPAGE SHOWCASES TOP 8 CURATED TRENDY ITEMS) */}
      <div id="trending">
        <Title
          label="MOST WANTED"
          title="Trending Drops & Featured Pieces"
          action="Browse All Departments"
          onClick={() => {
            onSelectCategory('All')
            go('category')
          }}
        />
      </div>

      <section className="product-grid">
        {trendyProducts.map((product) => (
          <ProductCard
            key={product._id || product.name}
            product={product}
            go={go}
            onSelectProduct={onSelectProduct}
            add={add}
            message={message}
          />
        ))}
      </section>

      {/* View All Departments Banner */}
      <div className="view-all-category-banner">
        <div>
          <h3>Explore Full Catalog by Category</h3>
          <p>Browse Fashion, Electronics, Home & Living, Travel, Eyewear, Timepieces and Workspace.</p>
        </div>
        <button
          className="button cream"
          onClick={() => {
            onSelectCategory('All')
            go('category')
          }}
          style={{ color: '#0b140e', fontWeight: 700 }}
        >
          View Category Storefronts <ArrowRight size={16} />
        </button>
      </div>

      {/* 6. BUYING GUIDES */}
      {guides.length > 0 && (
        <section className="learn">
          <div>
            <p className="eyebrow">SHOP WITH CLARITY</p>
            <h2>
              Learn before you
              <br />
              <i>buy better.</i>
            </h2>
            <p>Practical guides, considered comparisons, and honest reviews made by people who know.</p>
            <button className="button dark" onClick={() => message('Buying guides opened')}>
              Explore all guides <ChevronRight size={17} />
            </button>
          </div>
          <div className="guide-grid">
            {guides.map((g) => (
              <article key={g._id || g.title} onClick={() => message(`${g.title} guide opened`)}>
                <img
                  src={g.image}
                  alt={g.title}
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85'
                  }}
                />
                <small>
                  {g.type} · {g.readTime}
                </small>
                <h3>{g.title}</h3>
              </article>
            ))}
          </div>
        </section>
      )}

      <Footer message={message} />
    </main>
  )
}
