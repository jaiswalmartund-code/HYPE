import React, { useState } from 'react'
import { Heart, Bookmark, Share2, ChevronRight, Volume2, VolumeX, ShoppingBag, Sparkles } from 'lucide-react'
import { Story, Product, Page } from '../types'

interface DiscoverPageProps {
  stories: Story[]
  products: Product[]
  go: (p: Page) => void
  onSelectProduct: (p: Product) => void
  add: (p: Product) => void
  likeStory: (id: string) => void
  message: (m: string) => void
}

export const DiscoverPage: React.FC<DiscoverPageProps> = ({
  stories,
  products,
  go,
  onSelectProduct,
  add,
  likeStory,
  message
}) => {
  const [activeFilter, setActiveFilter] = useState('For you')
  const [likedStories, setLikedStories] = useState<Record<string, boolean>>({})
  const [savedStories, setSavedStories] = useState<Record<string, boolean>>({})
  const [followingCreators, setFollowingCreators] = useState<Record<string, boolean>>({})
  const [muted, setMuted] = useState(false)

  const money = (val: number) => `$${val.toFixed(2)}`
  const filters = ['For you', 'Home', 'Style', 'Tech', 'Travel']

  const handleLike = (id: string) => {
    setLikedStories((prev) => {
      const isLiked = !prev[id]
      if (isLiked) {
        likeStory(id)
        message('Liked creator story!')
      }
      return { ...prev, [id]: isLiked }
    })
  }

  const handleSave = (id: string) => {
    setSavedStories((prev) => {
      const isSaved = !prev[id]
      message(isSaved ? 'Saved story to your Discover edit' : 'Removed story from saved')
      return { ...prev, [id]: isSaved }
    })
  }

  const toggleFollow = (creator: string) => {
    setFollowingCreators((prev) => {
      const isFollowing = !prev[creator]
      message(isFollowing ? `Now following ${creator}` : `Unfollowed ${creator}`)
      return { ...prev, [creator]: isFollowing }
    })
  }

  const handleShare = (productName: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
    }
    message(`Share link for "${productName}" copied to clipboard!`)
  }

  return (
    <main className="reels-page">
      {/* Top Filter Header Bar */}
      <div className="reels-top-bar">
        <div className="reels-title">
          <span className="reels-live-pulse" />
          <h2>DISCOVER</h2>
        </div>
        <div className="reels-filter-row">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`reel-filter-pill ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Main Reels Feed Container */}
      <section className="reels-feed-container">
        {stories.map((story, index) => {
          const product = products[index % products.length] || products[0]
          const storyId = story._id || story.creator
          const isLiked = likedStories[storyId]
          const isSaved = savedStories[storyId]
          const isFollowing = followingCreators[story.creator]

          return (
            <div className="reel-wrapper" key={`${story.creator}-${index}`}>
              {/* 9:16 Portrait Reel Card Frame */}
              <article className="reel-card">
                {/* Animated Top Progress Line */}
                <div className="reel-progress-line">
                  <div className="reel-progress-fill" style={{ width: `${Math.min(100, 35 + index * 20)}%` }} />
                </div>

                {/* Media Image & Gradient Shade */}
                <img className="reel-media" src={story.image} alt={story.product} />
                <div className="reel-gradient-overlay" />

                {/* Top Inner Badges */}
                <div className="reel-top-badges">
                  <span className="reel-category-tag">FEATURED STORY</span>
                  <button className="reel-sound-toggle" onClick={() => setMuted(!muted)}>
                    {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                    <span>{muted ? 'Sound Muted' : 'Original Audio'}</span>
                  </button>
                </div>

                {/* Bottom Overlay Content */}
                <div className="reel-content-overlay">
                  {/* Creator Header */}
                  <div className="reel-creator-row">
                    <div className="avatar-ring">
                      <img src={story.avatar} alt={story.creator} />
                    </div>
                    <div className="creator-details">
                      <b>{story.creator}</b>
                      <small>{story.handle}</small>
                    </div>
                    <button
                      className={`reel-follow-btn ${isFollowing ? 'following' : ''}`}
                      onClick={() => toggleFollow(story.creator)}
                    >
                      {isFollowing ? 'Following' : 'Follow'}
                    </button>
                  </div>

                  {/* Headline & Description */}
                  <h3 className="reel-title">{story.product}</h3>
                  <p className="reel-description">
                    Thoughtfully chosen, genuinely used, and saved to my everyday rotation.
                  </p>

                  {/* Featured Product Glass Card */}
                  {product && (
                    <div className="reel-product-card">
                      <img
                        src={product.image}
                        alt={product.name}
                        onClick={() => {
                          onSelectProduct(product)
                          go('product')
                        }}
                      />
                      <div
                        className="reel-product-info"
                        onClick={() => {
                          onSelectProduct(product)
                          go('product')
                        }}
                      >
                        <small>{product.brand || 'HYPE SELECT'}</small>
                        <h4>{product.name}</h4>
                        <span className="reel-product-price">{money(product.price)}</span>
                      </div>
                      <button
                        className="reel-add-bag-btn"
                        onClick={(e) => {
                          e.stopPropagation()
                          add(product)
                          message(`Added ${product.name} to bag!`)
                        }}
                      >
                        <ShoppingBag size={14} />
                        Add
                      </button>
                    </div>
                  )}
                </div>
              </article>

              {/* Instagram / Shorts Desktop Side Action Column */}
              <aside className="reel-side-actions">
                <button
                  className={`side-action-btn ${isLiked ? 'active-like' : ''}`}
                  onClick={() => handleLike(storyId)}
                  title="Like story"
                >
                  <div className="icon-circle">
                    <Heart size={21} fill={isLiked ? '#ff4b6e' : 'none'} color={isLiked ? '#ff4b6e' : 'currentColor'} />
                  </div>
                  <span>{(story.likes || 12) + (isLiked ? 1 : 0)}</span>
                </button>

                <button
                  className={`side-action-btn ${isSaved ? 'active-save' : ''}`}
                  onClick={() => handleSave(storyId)}
                  title="Save story"
                >
                  <div className="icon-circle">
                    <Bookmark size={21} fill={isSaved ? '#dceb9c' : 'none'} color={isSaved ? '#dceb9c' : 'currentColor'} />
                  </div>
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  className="side-action-btn"
                  onClick={() => handleShare(story.product)}
                  title="Share story"
                >
                  <div className="icon-circle">
                    <Share2 size={21} />
                  </div>
                  <span>Share</span>
                </button>

                <button
                  className="side-action-btn"
                  onClick={() => {
                    if (product) {
                      onSelectProduct(product)
                      go('product')
                    }
                  }}
                  title="View details"
                >
                  <div className="icon-circle">
                    <Sparkles size={21} />
                  </div>
                  <span>Details</span>
                </button>
              </aside>
            </div>
          )
        })}
      </section>
    </main>
  )
}
