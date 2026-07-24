import React, { useState } from 'react'
import { ArrowLeft, ChevronRight, Filter, Search, ArrowUpDown, Sparkles, Check, Package } from 'lucide-react'
import { Product, CategoryItem, Page } from '../types'
import { ProductCard } from '../components/product/ProductCard'
import { Footer } from '../components/common/Footer'
import { formatINR } from '../utils/formatters'

interface CategoryPageProps {
  categoryKey: string
  products: Product[]
  categories: CategoryItem[]
  go: (p: Page) => void
  onSelectProduct: (p: Product) => void
  onSelectCategory: (catKey: string) => void
  add: (p: Product) => void
  message: (m: string) => void
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  categoryKey,
  products,
  categories,
  go,
  onSelectProduct,
  onSelectCategory,
  add,
  message
}) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortOption, setSortOption] = useState<'featured' | 'low-high' | 'high-low' | 'rating'>('featured')
  const [inStockOnly, setInStockOnly] = useState(false)

  // Find active category details
  const activeCategoryObj = categories.find(
    (c) => (c.categoryKey || c.name).toLowerCase() === categoryKey.toLowerCase()
  )

  const categoryTitle = activeCategoryObj?.name || (categoryKey === 'All' ? 'All Collections' : categoryKey)
  const categoryTagline = activeCategoryObj?.tagline || 'Curated luxury items in INR'
  const categoryBgImage =
    activeCategoryObj?.image ||
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85'

  // Filter products strictly for this category
  let categoryProducts = products.filter((p) => {
    if (categoryKey !== 'All') {
      const pCat = p.category?.toLowerCase() || ''
      const target = categoryKey.toLowerCase()
      if (!pCat.includes(target) && !target.includes(pCat)) return false
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      const matchName = p.name.toLowerCase().includes(query)
      const matchBrand = p.brand.toLowerCase().includes(query)
      const matchTag = p.tag.toLowerCase().includes(query)
      if (!matchName && !matchBrand && !matchTag) return false
    }

    if (inStockOnly && p.inStock === false) return false

    return true
  })

  // Apply sorting
  if (sortOption === 'low-high') {
    categoryProducts = [...categoryProducts].sort((a, b) => a.price - b.price)
  } else if (sortOption === 'high-low') {
    categoryProducts = [...categoryProducts].sort((a, b) => b.price - a.price)
  } else if (sortOption === 'rating') {
    categoryProducts = [...categoryProducts].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating))
  }

  return (
    <main className="category-page-view">
      {/* Top Breadcrumbs & Return Bar */}
      <div className="category-page-breadcrumbs">
        <button className="back-to-shop-btn" onClick={() => go('shop')}>
          <ArrowLeft size={16} /> Return to Storefront
        </button>
        <div className="breadcrumb-trail">
          <span onClick={() => go('shop')}>Home</span>
          <ChevronRight size={13} />
          <span>Departments</span>
          <ChevronRight size={13} />
          <strong className="active-trail">{categoryTitle}</strong>
        </div>
      </div>

      {/* Dedicated Category Hero Banner */}
      <section className="category-hero-banner">
        <img
          src={categoryBgImage}
          alt={categoryTitle}
          onError={(e) => {
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85'
          }}
        />
        <div className="category-hero-overlay" />
        <div className="category-hero-content">
          <span className="category-count-pill">
            <Package size={13} /> {categoryProducts.length} Items Available
          </span>
          <h1>{categoryTitle}</h1>
          <p>{categoryTagline}</p>
        </div>
      </section>

      {/* Switch Category Chips */}
      <section className="category-switcher-bar">
        <div className="switcher-scroll-row">
          <button
            className={`switcher-chip ${categoryKey === 'All' ? 'active' : ''}`}
            onClick={() => onSelectCategory('All')}
          >
            All Products
          </button>

          {categories
            .filter((c) => c.categoryKey !== 'All' && c.name !== 'All Products')
            .map((cat) => {
              const key = cat.categoryKey || cat.name
              const isSelected = key.toLowerCase() === categoryKey.toLowerCase()
              return (
                <button
                  key={cat._id || cat.name}
                  className={`switcher-chip ${isSelected ? 'active' : ''}`}
                  onClick={() => onSelectCategory(key)}
                >
                  {cat.name}
                </button>
              )
            })}
        </div>
      </section>

      {/* Filter & Sort Toolbar */}
      <section className="category-filter-toolbar">
        <div className="filter-search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder={`Search within ${categoryTitle}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-controls-right">
          <label className="instock-checkbox-label">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            <span>In Stock Only</span>
          </label>

          <div className="sort-dropdown-box">
            <ArrowUpDown size={14} />
            <select value={sortOption} onChange={(e: any) => setSortOption(e.target.value)}>
              <option value="featured">Featured Drops</option>
              <option value="low-high">Price: Low to High (₹)</option>
              <option value="high-low">Price: High to Low (₹)</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </section>

      {/* Dedicated Category Product Grid */}
      <section className="category-product-grid-section">
        {categoryProducts.length > 0 ? (
          <div className="product-grid">
            {categoryProducts.map((product) => (
              <ProductCard
                key={product._id || product.name}
                product={product}
                go={go}
                onSelectProduct={onSelectProduct}
                add={add}
                message={message}
              />
            ))}
          </div>
        ) : (
          <div className="empty-category-products">
            <h3>No products found matching your filters in {categoryTitle}.</h3>
            <p>Try clearing your search query or enabling out-of-stock items.</p>
            <button
              className="button cream"
              onClick={() => {
                setSearchQuery('')
                setInStockOnly(false)
              }}
              style={{ color: '#0b140e', fontWeight: 700, marginTop: '16px' }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      <Footer message={message} />
    </main>
  )
}
