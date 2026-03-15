import React from 'react'
import { Github, Twitter, Heart, Code2, Mail } from 'lucide-react'

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="glass-morphism border-t border-dark-border/50 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-dark-accent to-purple-600 rounded-lg flex items-center justify-center">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">DataMorph</span>
            </div>
            <p className="text-dark-muted text-sm">
              Beautiful, modern developer utility for data type and format conversions across programming languages.
            </p>
          </div>

          {/* Product */}
          <div className="space-y-4">
            <h4 className="font-semibold text-dark-text">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#converter" className="text-dark-muted hover:text-dark-text transition-colors">
                  Data Converter
                </a>
              </li>
              <li>
                <a href="#utilities" className="text-dark-muted hover:text-dark-text transition-colors">
                  Quick Utilities
                </a>
              </li>
              <li>
                <a href="#formats" className="text-dark-muted hover:text-dark-text transition-colors">
                  Supported Formats
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold text-dark-text">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-dark-muted hover:text-dark-text transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-dark-muted hover:text-dark-text transition-colors">
                  API Reference
                </a>
              </li>
              <li>
                <a href="#" className="text-dark-muted hover:text-dark-text transition-colors">
                  Examples
                </a>
              </li>
              <li>
                <a href="#" className="text-dark-muted hover:text-dark-text transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h4 className="font-semibold text-dark-text">Connect</h4>
            <div className="flex space-x-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-dark-card rounded-lg flex items-center justify-center hover:bg-dark-accent/20 transition-colors border border-dark-border hover:border-dark-accent/50"
              >
                <Github className="w-5 h-5 text-dark-muted hover:text-dark-text" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-dark-card rounded-lg flex items-center justify-center hover:bg-dark-accent/20 transition-colors border border-dark-border hover:border-dark-accent/50"
              >
                <Twitter className="w-5 h-5 text-dark-muted hover:text-dark-text" />
              </a>
              <a
                href="mailto:contact@datamorph.dev"
                className="w-10 h-10 bg-dark-card rounded-lg flex items-center justify-center hover:bg-dark-accent/20 transition-colors border border-dark-border hover:border-dark-accent/50"
              >
                <Mail className="w-5 h-5 text-dark-muted hover:text-dark-text" />
              </a>
            </div>
            <p className="text-dark-muted text-sm">
              Built with <Heart className="w-3 h-3 inline text-red-400" /> for developers
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-dark-border/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-dark-muted">
              © {currentYear} DataMorph. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-dark-muted hover:text-dark-text transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-dark-muted hover:text-dark-text transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-dark-muted hover:text-dark-text transition-colors">
                License
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
