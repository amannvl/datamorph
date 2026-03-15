import { useState, useEffect } from 'react'
import { Header } from './components/Header'
import { ConversionWorkspace } from './components/ConversionWorkspace'
import { QuickUtilities } from './components/QuickUtilities'
import { SupportedFormats } from './components/SupportedFormats'
import { Footer } from './components/Footer'
import { ConversionHistory, FavoriteFormat } from './types'

function App() {
  const [history, setHistory] = useState<ConversionHistory[]>([])
  const [favorites, setFavorites] = useState<FavoriteFormat[]>([])

  useEffect(() => {
    // Load data from localStorage
    const savedHistory = localStorage.getItem('conversionHistory')
    const savedFavorites = localStorage.getItem('favoriteFormats')
    
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory))
      } catch (e) {
        console.error('Failed to parse history:', e)
      }
    }
    
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites))
      } catch (e) {
        console.error('Failed to parse favorites:', e)
      }
    }
  }, [])

  const addToHistory = (conversion: ConversionHistory) => {
    const newHistory = [conversion, ...history.slice(0, 19)] // Keep last 20
    setHistory(newHistory)
    localStorage.setItem('conversionHistory', JSON.stringify(newHistory))
  }

  const toggleFavorite = (format: string) => {
    const existing = favorites.find(f => f.format === format)
    let newFavorites
    
    if (existing) {
      newFavorites = favorites.filter(f => f.format !== format)
    } else {
      newFavorites = [...favorites, { format, timestamp: Date.now() }]
    }
    
    setFavorites(newFavorites)
    localStorage.setItem('favoriteFormats', JSON.stringify(newFavorites))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-primary via-dark-secondary to-dark-primary">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Hero Section */}
        <section className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">
            DataMorph
          </h1>
          <p className="text-xl text-dark-muted mb-8 max-w-2xl mx-auto">
            Beautiful, modern developer utility for data type and format conversions across programming languages
          </p>
        </section>

        {/* Main Conversion Workspace */}
        <section className="mb-16">
          <ConversionWorkspace 
            onConversion={addToHistory}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        </section>

        {/* Quick Utilities */}
        <section className="mb-16">
          <QuickUtilities />
        </section>

        {/* Supported Formats */}
        <section className="mb-16">
          <SupportedFormats />
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default App
