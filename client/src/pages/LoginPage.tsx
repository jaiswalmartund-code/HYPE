import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Mail, User as UserIcon, Eye, EyeOff, Sparkles, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { Page } from '../types'

interface LoginPageProps {
  go: (page: Page) => void
  message: (msg: string) => void
}

export const LoginPage: React.FC<LoginPageProps> = ({ go, message }) => {
  const { login, register, isAuthenticated, user, logout } = useAuth()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')

    if (!email || !password) {
      setErrorMessage('Please fill in all required fields.')
      return
    }

    if (mode === 'register' && !name) {
      setErrorMessage('Please enter your full name.')
      return
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.')
      return
    }

    setIsSubmitting(true)
    try {
      if (mode === 'login') {
        await login(email, password)
        message('Signed in successfully!')
        go('profile')
      } else {
        await register(name, email, password)
        message('Account created & signed in successfully!')
        go('profile')
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Authentication failed. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Pre-fill demo credentials for easy testing
  const handleQuickDemo = (demoEmail: string, demoPass: string, demoName?: string) => {
    setEmail(demoEmail)
    setPassword(demoPass)
    if (demoName) setName(demoName)
    setErrorMessage('')
  }

  if (isAuthenticated && user) {
    return (
      <main className="login-page">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="auth-card authenticated-card"
        >
          <div className="auth-header">
            <span className="auth-badge">
              <CheckCircle2 size={15} /> AUTHENTICATED
            </span>
            <img src={user.avatar} alt={user.name} className="auth-avatar-lg" />
            <h2>Welcome back, {user.name}</h2>
            <p className="auth-subtitle">{user.email} · {user.tier}</p>
          </div>

          <div className="auth-actions">
            <button className="button full cream" onClick={() => go('profile')}>
              View Profile Page <ArrowRight size={16} />
            </button>
            <button className="button full outline" onClick={() => go('shop')}>
              Continue Shopping
            </button>
            <button className="button full danger-outline" onClick={logout}>
              Sign Out from Account
            </button>
          </div>
        </motion.div>
      </main>
    )
  }

  return (
    <main className="login-page">
      <div className="login-backdrop-glow" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="auth-card"
      >
        <div className="auth-brand">
          <div className="logo-symbol">
            <Sparkles size={22} className="sparkle-icon" />
          </div>
          <h1>HY<span>PE</span></h1>
          <p className="auth-tagline">Curated Design · Exclusive Drops · JWT Secured</p>
        </div>

        {/* Tab Selector */}
        <div className="auth-tab-group">
          <button
            type="button"
            className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => {
              setMode('login')
              setErrorMessage('')
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
            onClick={() => {
              setMode('register')
              setErrorMessage('')
            }}
          >
            Create Account
          </button>
        </div>

        {/* Error Alert */}
        <AnimatePresence mode="wait">
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="auth-error-alert"
            >
              <AlertCircle size={18} />
              <span>{errorMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'register' && (
            <div className="form-group">
              <label htmlFor="auth-name">Full Name</label>
              <div className="input-field">
                <UserIcon size={18} className="input-icon" />
                <input
                  id="auth-name"
                  type="text"
                  placeholder="e.g. Alex Morgan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="auth-email">Email Address</label>
            <div className="input-field">
              <Mail size={18} className="input-icon" />
              <input
                id="auth-email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div className="form-group">
            <div className="label-row">
              <label htmlFor="auth-password">Password</label>
              {mode === 'login' && (
                <button
                  type="button"
                  className="forgot-link"
                  onClick={() => message('Password reset email sent (simulation).')}
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="input-field">
              <Lock size={18} className="input-icon" />
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                placeholder={mode === 'login' ? '••••••••' : 'Min. 6 characters'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isSubmitting}
              />
              <button
                type="button"
                className="toggle-password-btn"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`button full cream submit-auth-btn ${isSubmitting ? 'loading' : ''}`}
          >
            {isSubmitting ? (
              <span className="btn-spinner">Authenticating...</span>
            ) : mode === 'login' ? (
              <>
                Sign In to Account <ArrowRight size={18} />
              </>
            ) : (
              <>
                Create HYPE Membership <Sparkles size={18} />
              </>
            )}
          </button>
        </form>

        {/* Demo Accounts Pill Bar */}
        <div className="demo-accounts-box">
          <div className="demo-header">
            <ShieldCheck size={14} />
            <span>Quick Test Presets (JWT Authenticated)</span>
          </div>
          <div className="demo-buttons">
            <button
              type="button"
              className="demo-chip"
              onClick={() => {
                setMode('register')
                handleQuickDemo('alex@hype.com', 'password123', 'Alex Morgan')
              }}
            >
              Preset: Alex Morgan
            </button>
            <button
              type="button"
              className="demo-chip"
              onClick={() => {
                setMode('register')
                handleQuickDemo('creator@hype.com', 'hypepassword', 'Jordan Rivera')
              }}
            >
              Preset: Jordan Rivera
            </button>
          </div>
        </div>
      </motion.div>
    </main>
  )
}
