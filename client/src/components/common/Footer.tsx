import React from 'react'

interface FooterProps {
  message: (m: string) => void
}

export const Footer: React.FC<FooterProps> = ({ message }) => {
  return (
    <footer>
      <div className="footer-logo">
        HY<span>PE</span>
      </div>
      <p>Shop less. Find better.</p>
      <div>
        {['Instagram', 'About', 'Help', 'Terms'].map((link) => (
          <button key={link} onClick={() => message(`${link} opened`)}>
            {link}
          </button>
        ))}
      </div>
      <small>© 2026 HYPE, Inc. All rights reserved.</small>
    </footer>
  )
}
