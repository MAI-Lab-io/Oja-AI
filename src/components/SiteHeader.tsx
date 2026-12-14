import { useState } from 'react'
import { Brain, ChevronDown, Menu, X } from 'lucide-react'
import { Button } from './ui/button'

type Page = 'home' | 'models' | 'datasets' | 'contact' | 'documentation' | 'privacy' | 'terms'

interface SiteHeaderProps {
  activePage: Page
  signedIn?: boolean
  displayName?: string
  onAccountAction?: () => void
  onSignOut?: () => Promise<void>
}

export function SiteHeader({ activePage, signedIn = false, displayName, onAccountAction, onSignOut }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [signOutError, setSignOutError] = useState('')
  const aboutHref = activePage === 'home' ? '#what-is-oja-ai' : '/#what-is-oja-ai'
  const links = [
    { label: 'About ỌJÀ AI', href: aboutHref, page: null },
    { label: 'Oja Models', href: '/models', page: 'models' },
    { label: 'Oja Datasets', href: '/datasets', page: 'datasets' },
    { label: 'Contact', href: '/contact', page: 'contact' },
  ]

  return <header className="site-header">
    <div className="page-container site-header-inner">
      <a href="/" className="site-header-brand" aria-label="ỌJÀ AI home">
        <span className="site-header-brand-icon"><Brain className="h-6 w-6" aria-hidden="true" /></span>
        <span>ỌJÀ AI</span>
      </a>

      <Button type="button" variant="outline" size="icon" className="site-header-menu-button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="site-header-navigation" onClick={() => setMenuOpen(open => !open)}>
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </Button>

      <div id="site-header-navigation" className={`site-header-panel${menuOpen ? ' is-open' : ''}`}>
        <nav className="site-header-links" aria-label="Main navigation">
          {links.map(link => <a key={link.label} href={link.href} aria-current={link.page === activePage ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
        </nav>
        <div className="site-header-actions">
          {signedIn ? <>
            <Button asChild><a href="/dashboard" onClick={onAccountAction ? event => { event.preventDefault(); onAccountAction(); setMenuOpen(false) } : () => setMenuOpen(false)}>Dashboard</a></Button>
            <details className="site-header-account">
              <summary aria-label={`Open account menu${displayName ? ` for ${displayName}` : ''}`}><span>{displayName || 'Account'}</span><ChevronDown className="h-4 w-4" aria-hidden="true" /></summary>
              <div className="site-header-account-menu">
                <a href="/auth/change-password" onClick={() => setMenuOpen(false)}>Change password</a>
                <a href="/auth/connections" onClick={() => setMenuOpen(false)}>Linked sign-in accounts</a>
                <button type="button" disabled={!onSignOut} onClick={async () => {
                  setSignOutError('')
                  try {
                    await onSignOut?.()
                    window.location.assign('/')
                  } catch {
                    setSignOutError('Could not sign out. Please try again.')
                  }
                }}>Sign out</button>
                {signOutError && <p role="alert">{signOutError}</p>}
              </div>
            </details>
          </> : <>
            <Button asChild variant="outline"><a href="/auth/login" onClick={onAccountAction ? event => { event.preventDefault(); onAccountAction(); setMenuOpen(false) } : () => setMenuOpen(false)}>Sign in</a></Button>
            <Button asChild><a href="/auth/signup" onClick={() => setMenuOpen(false)}>Create account</a></Button>
          </>}
        </div>
      </div>
    </div>
  </header>
}
