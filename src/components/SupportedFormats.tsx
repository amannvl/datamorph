import React from 'react'
import { CheckCircle, Code, Database, Zap } from 'lucide-react'

const FORMAT_CATEGORIES = [
  {
    title: 'Data Formats',
    icon: Database,
    description: 'Standard data serialization and configuration formats',
    formats: [
      { name: 'JSON', description: 'JavaScript Object Notation', status: 'fully-supported' },
      { name: 'YAML', description: 'YAML Ain\'t Markup Language', status: 'fully-supported' },
      { name: 'XML', description: 'eXtensible Markup Language', status: 'fully-supported' },
      { name: 'TOML', description: 'Tom\'s Obvious, Minimal Language', status: 'fully-supported' },
      { name: 'CSV', description: 'Comma-Separated Values', status: 'fully-supported' },
      { name: 'INI', description: 'Configuration file format', status: 'fully-supported' },
      { name: 'BSON', description: 'Binary JSON representation', status: 'fully-supported' }
    ]
  },
  {
    title: 'Programming Languages',
    icon: Code,
    description: 'Generate type definitions and data structures',
    formats: [
      { name: 'JavaScript', description: 'JS object literals', status: 'fully-supported' },
      { name: 'TypeScript', description: 'TS interfaces and types', status: 'fully-supported' },
      { name: 'Go', description: 'Go structs with tags', status: 'fully-supported' },
      { name: 'Python', description: 'Dataclasses and Pydantic models', status: 'fully-supported' },
      { name: 'Java', description: 'POJO classes', status: 'fully-supported' },
      { name: 'C#', description: 'C# classes', status: 'fully-supported' },
      { name: 'PHP', description: 'Arrays and classes', status: 'fully-supported' },
      { name: 'Ruby', description: 'Hash objects', status: 'fully-supported' },
      { name: 'Kotlin', description: 'Data classes', status: 'fully-supported' },
      { name: 'Swift', description: 'Swift structs', status: 'fully-supported' },
      { name: 'Rust', description: 'Rust structs', status: 'fully-supported' },
      { name: 'SQL', description: 'Database schema', status: 'experimental' }
    ]
  },
  {
    title: 'Utilities',
    icon: Zap,
    description: 'Essential developer tools and transformations',
    formats: [
      { name: 'JSON Minify', description: 'Compress JSON output', status: 'fully-supported' },
      { name: 'JSON Prettify', description: 'Format JSON with indentation', status: 'fully-supported' },
      { name: 'YAML Prettify', description: 'Format YAML properly', status: 'fully-supported' },
      { name: 'Base64 Encode/Decode', description: 'Binary to text encoding', status: 'fully-supported' },
      { name: 'URL Encode/Decode', description: 'URL-safe encoding', status: 'fully-supported' },
      { name: 'Timestamp Converter', description: 'Unix timestamp to date', status: 'fully-supported' },
      { name: 'String Escape/Unescape', description: 'Special character handling', status: 'fully-supported' },
      { name: 'UUID Generator', description: 'Unique identifier generation', status: 'fully-supported' }
    ]
  }
]

const STATUS_BADGES = {
  'fully-supported': {
    color: 'bg-green-500/20 text-green-400 border-green-500/30',
    text: 'Fully Supported'
  },
  'experimental': {
    color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    text: 'Experimental'
  },
  'coming-soon': {
    color: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    text: 'Coming Soon'
  }
}

export const SupportedFormats: React.FC = () => {
  return (
    <section id="formats" className="space-y-12" aria-labelledby="formats-heading">
      <div className="text-center mb-8">
        <h2 id="formats-heading" className="text-3xl font-bold mb-2">Supported Formats</h2>
        <p className="text-dark-muted">Comprehensive support for data formats and programming languages</p>
      </div>

      <div className="space-y-12">
        {FORMAT_CATEGORIES.map((category, categoryIndex) => {
          const Icon = category.icon
          return (
            <div key={categoryIndex} className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-dark-accent to-purple-600 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold">{category.title}</h3>
                  <p className="text-dark-muted text-sm">{category.description}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {category.formats.map((format, formatIndex) => {
                  const status = STATUS_BADGES[format.status as keyof typeof STATUS_BADGES]
                  return (
                    <div
                      key={formatIndex}
                      className="glass-morphism rounded-lg p-4 card-hover group"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-semibold text-lg group-hover:text-dark-accent transition-colors">
                          {format.name}
                        </h4>
                        {format.status === 'fully-supported' && (
                          <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                        )}
                      </div>
                      
                      <p className="text-dark-muted text-sm mb-3">
                        {format.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className={`text-xs px-2 py-1 rounded-full border ${status.color}`}>
                          {status.text}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {/* Feature Highlights */}
      <div className="glass-morphism rounded-xl p-8 mt-12">
        <h3 className="text-2xl font-bold mb-6 text-center">Key Features</h3>
        
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="text-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h4 className="font-semibold mb-2 text-sm sm:text-base">Auto-detection</h4>
            <p className="text-dark-muted text-xs sm:text-sm">Automatically detects input format for seamless conversion</p>
          </div>
          
          <div className="text-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h4 className="font-semibold mb-2 text-sm sm:text-base">Lightning Fast</h4>
            <p className="text-dark-muted text-xs sm:text-sm">Client-side processing ensures instant conversions</p>
          </div>
          
          <div className="text-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Database className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h4 className="font-semibold mb-2 text-sm sm:text-base">No Server Required</h4>
            <p className="text-dark-muted text-xs sm:text-sm">All processing happens in your browser for privacy</p>
          </div>
          
          <div className="text-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Code className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h4 className="font-semibold mb-2 text-sm sm:text-base">Type-Safe</h4>
            <p className="text-dark-muted text-xs sm:text-sm">Generate proper type definitions for multiple languages</p>
          </div>
        </div>
      </div>
    </section>
  )
}
