'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ThemeToggle } from './theme-toggle'
import './navigation.css'
import { useState, useEffect, useRef } from 'react'

const navigation = [
  {
    title: 'Getting Started',
    links: [
      { title: 'Introduction', href: '/' },
      { title: 'Mission & Vision', href: '/mission&vision' },
      { title: 'White-paper', href: '/white-paper' },
      { title: 'Features', href: '/unique-features' },
    ],
  },
  {
    title: 'Unique Features',
    links: [
      { title: 'NFT Launchpad', href: '/nft-launchpad' },
      { title: 'Token Launchpad', href: '/token-launchpad' },
      { title: 'Decentralized Exchange', href: '/dex' },
    ],
  },
  {
    title: 'Project',
    links: [
      { title: 'Road-map', href: '/road-map' },
      { title: 'Tokenomics', href: '/tokenomics' },
      { title: 'BPAD-PIONEER NFT collection', href: '/pioneer-nft' },
      { title: 'Community', href: '/community' },
    ],
  },
]

export default function Navigation() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const sidebarRef = useRef<HTMLElement>(null)
  const toggleButtonRef = useRef<HTMLButtonElement>(null)

  // Check if we're on mobile when component mounts and when window resizes
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    // Initial check
    checkIfMobile()
    
    // Add event listener for window resize
    window.addEventListener('resize', checkIfMobile)
    
    // Cleanup
    return () => window.removeEventListener('resize', checkIfMobile)
  }, [])

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node) &&
        toggleButtonRef.current &&
        !toggleButtonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMenuOpen])

  // Prevent body scroll when menu is open on mobile
  useEffect(() => {
    if (isMobile) {
      if (isMenuOpen) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
    }
    
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen, isMobile])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <>
      {/* Mobile hamburger button - always visible on mobile */}
      <button 
        ref={toggleButtonRef}
        className="mobile-menu-toggle"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {isMenuOpen ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </>
          ) : (
            <>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </>
          )}
        </svg>
      </button>

      {/* Backdrop overlay */}
      <div 
        className={`sidebar-backdrop ${isMenuOpen ? 'active' : ''}`} 
        onClick={() => setIsMenuOpen(false)}
      />

      <nav ref={sidebarRef} className={`sidebar ${isMenuOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <Link href="/" className="logo">
            ICE-BLOCKPAD
          </Link>
          <div className="sidebar-controls">
            <ThemeToggle />
            <button 
              className="menu-toggle" 
              onClick={toggleMenu}
              aria-label="Close menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
        <div className="sidebar-content">
          {navigation.map((section) => (
            <div key={section.title} className="sidebar-section">
              <h2 className="sidebar-section-title">
                {section.title}
              </h2>
              <div className="sidebar-links">
                {section.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`sidebar-link ${pathname === link.href ? 'active' : ''}`}
                    onClick={() => isMobile && setIsMenuOpen(false)}
                  >
                    {link.title}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </>
  )
} 