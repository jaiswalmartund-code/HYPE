import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Page, Product } from './types'
import { Header } from './components/common/Header'
import { CartDrawer } from './components/cart/CartDrawer'
import { SearchModal } from './components/search/SearchModal'
import { CheckoutModal } from './components/cart/CheckoutModal'
import { Toast } from './components/common/Toast'
import { ShopPage } from './pages/ShopPage'
import { DiscoverPage } from './pages/DiscoverPage'
import { ProductPage } from './pages/ProductPage'
import { ProfilePage } from './pages/ProfilePage'
import { StudioPage } from './pages/StudioPage'
import { LoginPage } from './pages/LoginPage'
import { CategoryPage } from './pages/CategoryPage'
import { AuthProvider } from './context/AuthContext'
import { useProducts } from './hooks/useProducts'
import { useCart } from './hooks/useCart'
import { useStories } from './hooks/useStories'
import { useCollections } from './hooks/useCollections'
import { useCategories } from './hooks/useCategories'
import { useGuides } from './hooks/useGuides'
import { useUserProfile } from './hooks/useUserProfile'
import { useStudioStats } from './hooks/useStudioStats'

const routes: Record<Page, string> = {
  shop: '/',
  discover: '/discover',
  product: '/product',
  profile: '/profile',
  studio: '/studio',
  login: '/login',
  category: '/category'
}

const pageForPath = (path: string): Page =>
  (Object.entries(routes).find(([, value]) => value === path)?.[0] as Page) || 'shop'

function MainApp() {
  const [page, setPage] = useState<Page>(() => pageForPath(location.pathname))
  const [searchOpen, setSearchOpen] = useState(false)
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false)
  const [notice, setNotice] = useState('')

  // Selected Category State for Category Storefront Page
  const [selectedCategoryKey, setSelectedCategoryKey] = useState<string>('Fashion')

  // Custom Hooks with Backend MongoDB Synchronization
  const { products, addProduct } = useProducts()
  const { cart, cartOpen, setCartOpen, cartCount, addToCart, updateQuantity, removeFromCart, clearCart } = useCart()
  const { stories, likeStory } = useStories()
  const { collections } = useCollections()
  const { categories } = useCategories()
  const { guides } = useGuides()
  const { profile } = useUserProfile()
  const { studioStats } = useStudioStats()

  // Selected product state for Product detail page
  const [selectedProduct, setSelectedProduct] = useState<Product>(() => products[0])

  useEffect(() => {
    if (products.length > 0 && (!selectedProduct || !selectedProduct.name)) {
      setSelectedProduct(products[0])
    }
  }, [products, selectedProduct])

  const go = (next: Page) => {
    history.pushState({ page: next }, '', routes[next])
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const listener = () => setPage(pageForPath(location.pathname))
    window.addEventListener('popstate', listener)
    return () => window.removeEventListener('popstate', listener)
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 3000)
    return () => clearTimeout(timer)
  }, [notice])

  const cartSubtotal = cart.reduce((sum, line) => sum + (line.product?.price || 0) * line.quantity, 0)

  return (
    <>
      {/* Hide Header on Studio and Login pages as requested */}
      <AnimatePresence>
        {page !== 'studio' && page !== 'login' && (
          <Header
            page={page}
            go={go}
            cartCount={cartCount}
            openCart={() => setCartOpen(true)}
            openSearch={() => setSearchOpen(true)}
            message={setNotice}
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {page === 'shop' && (
          <motion.div key="shop">
            <ShopPage
              products={products}
              collections={collections}
              stories={stories}
              categories={categories}
              guides={guides}
              go={go}
              onSelectProduct={setSelectedProduct}
              onSelectCategory={setSelectedCategoryKey}
              add={addToCart}
              message={setNotice}
            />
          </motion.div>
        )}

        {page === 'category' && (
          <motion.div key="category">
            <CategoryPage
              categoryKey={selectedCategoryKey}
              products={products}
              categories={categories}
              go={go}
              onSelectProduct={setSelectedProduct}
              onSelectCategory={setSelectedCategoryKey}
              add={addToCart}
              message={setNotice}
            />
          </motion.div>
        )}

        {page === 'discover' && (
          <motion.div key="discover">
            <DiscoverPage
              stories={stories}
              products={products}
              go={go}
              onSelectProduct={setSelectedProduct}
              add={addToCart}
              likeStory={likeStory}
              message={setNotice}
            />
          </motion.div>
        )}

        {page === 'product' && (
          <motion.div key="product">
            <ProductPage
              product={selectedProduct || products[0]}
              add={addToCart}
              message={setNotice}
              onBuyNow={() => {
                setCheckoutModalOpen(true)
              }}
            />
          </motion.div>
        )}

        {page === 'profile' && (
          <motion.div key="profile">
            <ProfilePage profile={profile} message={setNotice} go={go} />
          </motion.div>
        )}

        {page === 'login' && (
          <motion.div key="login">
            <LoginPage go={go} message={setNotice} />
          </motion.div>
        )}

        {page === 'studio' && (
          <StudioPage
            studioStats={studioStats}
            go={go}
            onAddProduct={addProduct}
            message={setNotice}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen && (
          <CartDrawer
            lines={cart}
            close={() => setCartOpen(false)}
            add={addToCart}
            remove={removeFromCart}
            updateQty={updateQuantity}
            go={go}
            onCheckout={() => {
              setCartOpen(false)
              setCheckoutModalOpen(true)
            }}
          />
        )}

        {checkoutModalOpen && (
          <CheckoutModal
            lines={cart}
            totalAmount={cartSubtotal || (selectedProduct ? selectedProduct.price : 12999)}
            close={() => setCheckoutModalOpen(false)}
            onOrderSuccess={() => {
              clearCart()
              setNotice('Order placed successfully! Redirecting to My Orders...')
            }}
            go={go}
            message={setNotice}
          />
        )}

        {searchOpen && (
          <SearchModal
            products={products}
            close={() => setSearchOpen(false)}
            go={go}
            onSelectProduct={setSelectedProduct}
          />
        )}

        {notice && <Toast message={notice} />}
      </AnimatePresence>
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  )
}
