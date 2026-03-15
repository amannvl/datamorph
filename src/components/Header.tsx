import React from 'react'
import { Code2, Github, Menu, X } from 'lucide-react'

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  return (
    <header className="glass-morphism sticky top-0 z-50 border-b border-dark-border/50" role="banner">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-dark-accent to-purple-600 rounded-lg flex items-center justify-center" aria-hidden="true">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">DataMorph</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" role="navigation" aria-label="Main navigation">
            <a href="#converter" className="text-dark-muted hover:text-dark-text transition-colors">
              Converter
            </a>
            <a href="#utilities" className="text-dark-muted hover:text-dark-text transition-colors">
              Utilities
            </a>
            <a href="#formats" className="text-dark-muted hover:text-dark-text transition-colors">
              Formats
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-dark-muted hover:text-dark-text transition-colors"
              aria-label="View on GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-dark-muted hover:text-dark-text transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav 
            id="mobile-menu"
            className="md:hidden mt-4 pb-4 border-t border-dark-border/50 pt-4"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col space-y-3">
              <a 
                href="#converter" 
                className="text-dark-muted hover:text-dark-text transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Converter
              </a>
              <a 
                href="#utilities" 
                className="text-dark-muted hover:text-dark-text transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Utilities
              </a>
              <a 
                href="#formats" 
                className="text-dark-muted hover:text-dark-text transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Formats
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-dark-muted hover:text-dark-text transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                GitHub
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
