import React, { useState, useEffect } from 'react'
import { 
  Copy, 
  Download, 
  Trash2, 
  FileText, 
  Settings,
  Star,
  Play
} from 'lucide-react'
import { DataConverter } from '../utils/conversion'
import { InputFormat, OutputFormat, ConversionHistory, FavoriteFormat } from '../types'

interface ConversionWorkspaceProps {
  onConversion: (conversion: ConversionHistory) => void
  favorites: FavoriteFormat[]
  onToggleFavorite: (format: string) => void
}

const INPUT_FORMATS: { value: InputFormat; label: string; category: string }[] = [
  { value: 'auto', label: 'Auto-detect', category: 'smart' },
  { value: 'json', label: 'JSON', category: 'data' },
  { value: 'yaml', label: 'YAML', category: 'data' },
  { value: 'xml', label: 'XML', category: 'data' },
  { value: 'toml', label: 'TOML', category: 'data' },
  { value: 'csv', label: 'CSV', category: 'data' },
  { value: 'ini', label: 'INI', category: 'data' },
  { value: 'javascript', label: 'JavaScript', category: 'code' },
  { value: 'typescript', label: 'TypeScript', category: 'code' }
]

const OUTPUT_FORMATS: { value: OutputFormat; label: string; category: string }[] = [
  { value: 'json', label: 'JSON', category: 'data' },
  { value: 'minified-json', label: 'Minified JSON', category: 'utility' },
  { value: 'prettified-json', label: 'Prettified JSON', category: 'utility' },
  { value: 'yaml', label: 'YAML', category: 'data' },
  { value: 'prettified-yaml', label: 'Prettified YAML', category: 'utility' },
  { value: 'xml', label: 'XML', category: 'data' },
  { value: 'toml', label: 'TOML', category: 'data' },
  { value: 'csv', label: 'CSV', category: 'data' },
  { value: 'ini', label: 'INI', category: 'data' },
  { value: 'javascript', label: 'JavaScript', category: 'code' },
  { value: 'typescript', label: 'TypeScript', category: 'code' },
  { value: 'golang-struct', label: 'Go Struct', category: 'code' },
  { value: 'python-dataclass', label: 'Python Dataclass', category: 'code' },
  { value: 'python-pydantic', label: 'Pydantic Model', category: 'code' },
  { value: 'java-pojo', label: 'Java POJO', category: 'code' },
  { value: 'csharp-class', label: 'C# Class', category: 'code' },
  { value: 'php-array', label: 'PHP Array', category: 'code' },
  { value: 'php-class', label: 'PHP Class', category: 'code' },
  { value: 'ruby-hash', label: 'Ruby Hash', category: 'code' },
  { value: 'kotlin-dataclass', label: 'Kotlin Data Class', category: 'code' },
  { value: 'swift-struct', label: 'Swift Struct', category: 'code' },
  { value: 'rust-struct', label: 'Rust Struct', category: 'code' },
  { value: 'sql-schema', label: 'SQL Schema', category: 'code' },
  { value: 'bson', label: 'BSON View', category: 'data' },
  { value: 'base64-encoded', label: 'Base64 Encode', category: 'utility' },
  { value: 'base64-decoded', label: 'Base64 Decode', category: 'utility' },
  { value: 'url-encoded', label: 'URL Encode', category: 'utility' },
  { value: 'url-decoded', label: 'URL Decode', category: 'utility' },
  { value: 'timestamp-to-date', label: 'Timestamp to Date', category: 'utility' },
  { value: 'date-to-timestamp', label: 'Date to Timestamp', category: 'utility' }
]

const SAMPLE_DATA: Record<string, string> = {
  'auto': '',
  json: `{
  "user": {
    "id": 123,
    "name": "John Doe",
    "email": "john@example.com",
    "active": true,
    "roles": ["admin", "user"],
    "profile": {
      "age": 30,
      "city": "New York"
    }
  },
  "timestamp": 1715788800
}`,
  yaml: `user:
  id: 123
  name: John Doe
  email: john@example.com
  active: true
  roles:
    - admin
    - user
  profile:
    age: 30
    city: New York
timestamp: 1715788800`,
  csv: `id,name,email,active,age
1,John Doe,john@example.com,true,30
2,Jane Smith,jane@example.com,false,25`,
  xml: `<?xml version="1.0" encoding="UTF-8"?>
<user>
  <id>123</id>
  <name>John Doe</name>
  <email>john@example.com</email>
  <active>true</active>
  <roles>
    <role>admin</role>
    <role>user</role>
  </roles>
</user>`,
  toml: `[user]
id = 123
name = "John Doe"
email = "john@example.com"
active = true
roles = ["admin", "user"]

[user.profile]
age = 30
city = "New York"

timestamp = 1715788800`,
  ini: `[user]
id = 123
name = John Doe
email = john@example.com
active = true

[profile]
age = 30
city = New York`,
  javascript: `const data = {
  user: {
    id: 123,
    name: "John Doe",
    email: "john@example.com",
    active: true,
    roles: ["admin", "user"],
    profile: {
      age: 30,
      city: "New York"
    }
  },
  timestamp: 1715788800
};`,
  typescript: `const data: any = {
  user: {
    id: 123,
    name: "John Doe",
    email: "john@example.com",
    active: true,
    roles: ["admin", "user"],
    profile: {
      age: 30,
      city: "New York"
    }
  },
  timestamp: 1715788800
};`
}

export const ConversionWorkspace: React.FC<ConversionWorkspaceProps> = ({
  onConversion,
  favorites,
  onToggleFavorite
}) => {
  const [inputFormat, setInputFormat] = useState<InputFormat>('auto')
  const [outputFormat, setOutputFormat] = useState<OutputFormat>('json')
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (inputFormat === 'auto' && input.trim()) {
      const detected = DataConverter.detectFormat(input)
      if (detected !== 'auto') {
        // We could show the detected format, but keep auto for flexibility
      }
    }
  }, [input, inputFormat])

  const handleConvert = () => {
    if (!input.trim()) {
      setError('Please input some data to convert')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const parsedData = DataConverter.parseInput(input, inputFormat)
      const result = DataConverter.convert(parsedData, outputFormat)
      
      if (result.success && result.data) {
        setOutput(result.data)
        
        // Save to history
        const conversion: ConversionHistory = {
          id: Date.now().toString(),
          inputFormat,
          outputFormat,
          input,
          output: result.data,
          timestamp: Date.now()
        }
        onConversion(conversion)
      } else {
        setError(result.error || 'Conversion failed')
        setOutput('')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred')
      setOutput('')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(output)
    // Could show a toast notification here
  }

  const handleDownload = () => {
    const extension = getFileExtension(outputFormat)
    const blob = new Blob([output], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `converted.${extension}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleClear = () => {
    setInput('')
    setOutput('')
    setError('')
  }

  const loadSampleData = () => {
    const format = inputFormat === 'auto' ? 'json' : inputFormat
    const sample = SAMPLE_DATA[format]
    if (sample) {
      setInput(sample)
      setError('')
    }
  }

  const getFileExtension = (format: OutputFormat): string => {
    const extensions: Record<string, string> = {
      'json': 'json',
      'minified-json': 'json',
      'prettified-json': 'json',
      'yaml': 'yaml',
      'prettified-yaml': 'yaml',
      'xml': 'xml',
      'toml': 'toml',
      'csv': 'csv',
      'ini': 'ini',
      'javascript': 'js',
      'typescript': 'ts',
      'golang-struct': 'go',
      'python-dataclass': 'py',
      'python-pydantic': 'py',
      'java-pojo': 'java',
      'csharp-class': 'cs',
      'php-array': 'php',
      'php-class': 'php',
      'ruby-hash': 'rb',
      'kotlin-dataclass': 'kt',
      'swift-struct': 'swift',
      'rust-struct': 'rs',
      'sql-schema': 'sql',
      'bson': 'json',
      'base64-encoded': 'txt',
      'base64-decoded': 'txt',
      'url-encoded': 'txt',
      'url-decoded': 'txt',
      'timestamp-to-date': 'txt',
      'date-to-timestamp': 'txt'
    }
    return extensions[format] || 'txt'
  }

  const isFavorite = (format: string) => favorites.some(f => f.format === format)

  return (
    <section id="converter" className="space-y-6" role="main" aria-labelledby="converter-heading">
      <div className="text-center mb-8">
        <h2 id="converter-heading" className="text-3xl font-bold mb-2">Data Conversion Workspace</h2>
        <p className="text-dark-muted">Convert between data formats and programming languages</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="glass-morphism rounded-xl p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Input Data
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={loadSampleData}
                className="btn-secondary text-xs sm:text-sm px-2 sm:px-3 py-1"
              >
                Sample Data
              </button>
              <button
                onClick={handleClear}
                className="btn-secondary text-xs sm:text-sm px-2 sm:px-3 py-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="input-format" className="block text-sm font-medium mb-2">Input Format</label>
            <select
              id="input-format"
              value={inputFormat}
              onChange={(e) => setInputFormat(e.target.value as InputFormat)}
              className="input-field w-full text-sm"
              aria-describedby="input-format-help"
            >
              {INPUT_FORMATS.map(format => (
                <option key={format.value} value={format.value}>
                  {format.label}
                </option>
              ))}
            </select>
            <span id="input-format-help" className="sr-only">Select the format of your input data or choose auto-detect</span>
          </div>

          <div className="mb-4">
            <label htmlFor="input-data" className="block text-sm font-medium mb-2">Data Input</label>
            <textarea
              id="input-data"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your data here..."
              className="input-field w-full h-48 sm:h-64 resize-none font-mono text-xs sm:text-sm scrollbar-thin"
              aria-describedby="input-help"
            />
            <span id="input-help" className="sr-only">Enter your data to be converted. Supports JSON, YAML, XML, TOML, CSV, INI, JavaScript, and TypeScript formats.</span>
          </div>

          {error && (
            <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-3 text-red-400 text-sm">
              {error}
            </div>
          )}
        </div>

        {/* Output Panel */}
        <div className="glass-morphism rounded-xl p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Output Result
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onToggleFavorite(outputFormat)}
                className={`btn-secondary text-xs sm:text-sm px-2 sm:px-3 py-1 ${isFavorite(outputFormat) ? 'text-yellow-400' : ''}`}
              >
                <Star className={`w-4 h-4 ${isFavorite(outputFormat) ? 'fill-current' : ''}`} />
              </button>
              {output && (
                <>
                  <button
                    onClick={handleCopy}
                    className="btn-secondary text-xs sm:text-sm px-2 sm:px-3 py-1"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleDownload}
                    className="btn-secondary text-xs sm:text-sm px-2 sm:px-3 py-1"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="output-format" className="block text-sm font-medium mb-2">Output Format</label>
            <select
              id="output-format"
              value={outputFormat}
              onChange={(e) => setOutputFormat(e.target.value as OutputFormat)}
              className="input-field w-full text-sm"
              aria-describedby="output-format-help"
            >
              <optgroup label="Data Formats">
                {OUTPUT_FORMATS.filter(f => f.category === 'data').map(format => (
                  <option key={format.value} value={format.value}>
                    {format.label}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Code Generation">
                {OUTPUT_FORMATS.filter(f => f.category === 'code').map(format => (
                  <option key={format.value} value={format.value}>
                    {format.label}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Utilities">
                {OUTPUT_FORMATS.filter(f => f.category === 'utility').map(format => (
                  <option key={format.value} value={format.value}>
                    {format.label}
                  </option>
                ))}
              </optgroup>
            </select>
            <span id="output-format-help" className="sr-only">Select the desired output format for your converted data</span>
          </div>

          <div className="mb-4">
            <label htmlFor="output-data" className="block text-sm font-medium mb-2">Output</label>
            <textarea
              id="output-data"
              value={output}
              readOnly
              placeholder="Converted output will appear here..."
              className="input-field w-full h-48 sm:h-64 resize-none font-mono text-xs sm:text-sm scrollbar-thin bg-dark-input/50"
              aria-describedby="output-help"
            />
            <span id="output-help" className="sr-only">Your converted data will appear here. You can copy or download the result.</span>
          </div>

          <button
            onClick={handleConvert}
            disabled={isLoading || !input.trim()}
            className="btn-primary w-full flex items-center justify-center gap-2 text-sm sm:text-base py-2 sm:py-2"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Converting...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Convert Data
              </>
            )}
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-2 sm:gap-3 justify-center">
        {favorites.map(fav => (
          <button
            key={fav.format}
            onClick={() => setOutputFormat(fav.format as OutputFormat)}
            className="btn-secondary text-xs sm:text-sm px-3 sm:px-4 py-2 flex items-center gap-2"
          >
            <Star className="w-3 h-3 fill-current text-yellow-400" />
            {fav.format}
          </button>
        ))}
      </div>
    </section>
  )
}
