import React, { useState } from 'react'
import { 
  Hash, 
  Link, 
  Clock, 
  FileText, 
  Copy, 
  Shield,
  Globe
} from 'lucide-react'

export const QuickUtilities: React.FC = () => {
  const [base64Input, setBase64Input] = useState('')
  const [base64Output, setBase64Output] = useState('')
  const [urlInput, setUrlInput] = useState('')
  const [urlOutput, setUrlOutput] = useState('')
  const [timestampInput, setTimestampInput] = useState('')
  const [timestampOutput, setTimestampOutput] = useState('')
  const [jsonInput, setJsonInput] = useState('')
  const [jsonOutput, setJsonOutput] = useState('')
  const [stringInput, setStringInput] = useState('')
  const [stringOutput, setStringOutput] = useState('')
  const [uuidOutput, setUuidOutput] = useState('')

  const handleBase64Encode = () => {
    try {
      const encoded = btoa(unescape(encodeURIComponent(base64Input)))
      setBase64Output(encoded)
    } catch (error) {
      setBase64Output('Error encoding text')
    }
  }

  const handleBase64Decode = () => {
    try {
      const decoded = decodeURIComponent(escape(atob(base64Input)))
      setBase64Output(decoded)
    } catch (error) {
      setBase64Output('Error decoding Base64')
    }
  }

  const handleUrlEncode = () => {
    try {
      const encoded = encodeURIComponent(urlInput)
      setUrlOutput(encoded)
    } catch (error) {
      setUrlOutput('Error encoding URL')
    }
  }

  const handleUrlDecode = () => {
    try {
      const decoded = decodeURIComponent(urlInput)
      setUrlOutput(decoded)
    } catch (error) {
      setUrlOutput('Error decoding URL')
    }
  }

  const handleTimestampToDate = () => {
    try {
      const timestamp = parseInt(timestampInput)
      const date = new Date(timestamp * 1000)
      setTimestampOutput(date.toISOString())
    } catch (error) {
      setTimestampOutput('Invalid timestamp')
    }
  }

  const handleDateToTimestamp = () => {
    try {
      const date = new Date(timestampInput)
      const timestamp = date.getTime()
      setTimestampOutput(timestamp.toString())
    } catch (error) {
      setTimestampOutput('Invalid date')
    }
  }

  const handleJsonPrettify = () => {
    try {
      const parsed = JSON.parse(jsonInput)
      setJsonOutput(JSON.stringify(parsed, null, 2))
    } catch (error) {
      setJsonOutput('Invalid JSON')
    }
  }

  const handleJsonMinify = () => {
    try {
      const parsed = JSON.parse(jsonInput)
      setJsonOutput(JSON.stringify(parsed))
    } catch (error) {
      setJsonOutput('Invalid JSON')
    }
  }

  const handleStringEscape = () => {
    try {
      const escaped = stringInput.replace(/[\\"']/g, '\\$&').replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\t/g, '\\t')
      setStringOutput(escaped)
    } catch (error) {
      setStringOutput('Error escaping string')
    }
  }

  const handleStringUnescape = () => {
    try {
      const unescaped = stringInput.replace(/\\n/g, '\n').replace(/\\r/g, '\r').replace(/\\t/g, '\t').replace(/\\"/g, '"').replace(/\\'/g, "'")
      setStringOutput(unescaped)
    } catch (error) {
      setStringOutput('Error unescaping string')
    }
  }

  const generateUUID = () => {
    const uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0
      const v = c === 'x' ? r : (r & 0x3 | 0x8)
      return v.toString(16)
    })
    setUuidOutput(uuid)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <section id="utilities" className="space-y-6" aria-labelledby="utilities-heading">
      <div className="text-center mb-8">
        <h2 id="utilities-heading" className="text-3xl font-bold mb-2">Quick Utilities</h2>
        <p className="text-dark-muted">Essential developer tools for everyday use</p>
      </div>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Base64 Utility */}
        <div className="glass-morphism rounded-xl p-4 sm:p-6 card-hover">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Hash className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold">Base64</h3>
          </div>

          <div className="space-y-3">
            <textarea
              value={base64Input}
              onChange={(e) => setBase64Input(e.target.value)}
              placeholder="Enter text to encode/decode..."
              className="input-field w-full h-20 sm:h-24 resize-none text-xs sm:text-sm"
            />
            
            <div className="flex gap-2">
              <button
                onClick={handleBase64Encode}
                className="btn-secondary text-xs sm:text-sm flex-1"
              >
                Encode
              </button>
              <button
                onClick={handleBase64Decode}
                className="btn-secondary text-xs sm:text-sm flex-1"
              >
                Decode
              </button>
            </div>

            {base64Output && (
              <div className="relative">
                <textarea
                  value={base64Output}
                  readOnly
                  className="input-field w-full h-20 sm:h-24 resize-none text-xs sm:text-sm bg-dark-input/50"
                />
                <button
                  onClick={() => copyToClipboard(base64Output)}
                  className="absolute top-2 right-2 btn-secondary text-xs px-2 py-1"
                >
                  <Copy className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* URL Encode/Decode Utility */}
        <div className="glass-morphism rounded-xl p-4 sm:p-6 card-hover">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
              <Link className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold">URL Encode</h3>
          </div>

          <div className="space-y-3">
            <textarea
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Enter URL or text to encode/decode..."
              className="input-field w-full h-20 sm:h-24 resize-none text-xs sm:text-sm"
            />
            
            <div className="flex gap-2">
              <button
                onClick={handleUrlEncode}
                className="btn-secondary text-xs sm:text-sm flex-1"
              >
                Encode
              </button>
              <button
                onClick={handleUrlDecode}
                className="btn-secondary text-xs sm:text-sm flex-1"
              >
                Decode
              </button>
            </div>

            {urlOutput && (
              <div className="relative">
                <textarea
                  value={urlOutput}
                  readOnly
                  className="input-field w-full h-20 sm:h-24 resize-none text-xs sm:text-sm bg-dark-input/50"
                />
                <button
                  onClick={() => copyToClipboard(urlOutput)}
                  className="absolute top-2 right-2 btn-secondary text-xs px-2 py-1"
                >
                  <Copy className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Timestamp Utility */}
        <div className="glass-morphism rounded-xl p-4 sm:p-6 card-hover">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold">Timestamp</h3>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              value={timestampInput}
              onChange={(e) => setTimestampInput(e.target.value)}
              placeholder="Enter timestamp or date..."
              className="input-field w-full text-xs sm:text-sm"
            />
            
            <div className="flex gap-2">
              <button
                onClick={handleTimestampToDate}
                className="btn-secondary text-xs sm:text-sm flex-1"
              >
                to Date
              </button>
              <button
                onClick={handleDateToTimestamp}
                className="btn-secondary text-xs sm:text-sm flex-1"
              >
                to Timestamp
              </button>
            </div>

            {timestampOutput && (
              <div className="relative">
                <textarea
                  value={timestampOutput}
                  readOnly
                  className="input-field w-full h-20 sm:h-24 resize-none text-xs sm:text-sm bg-dark-input/50"
                />
                <button
                  onClick={() => copyToClipboard(timestampOutput)}
                  className="absolute top-2 right-2 btn-secondary text-xs px-2 py-1"
                >
                  <Copy className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* JSON Utility */}
        <div className="glass-morphism rounded-xl p-4 sm:p-6 card-hover">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center">
              <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold">JSON</h3>
          </div>

          <div className="space-y-3">
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder="Enter JSON to prettify/minify..."
              className="input-field w-full h-20 sm:h-24 resize-none text-xs sm:text-sm"
            />
            
            <div className="flex gap-2">
              <button
                onClick={handleJsonPrettify}
                className="btn-secondary text-xs sm:text-sm flex-1"
              >
                Prettify
              </button>
              <button
                onClick={handleJsonMinify}
                className="btn-secondary text-xs sm:text-sm flex-1"
              >
                Minify
              </button>
            </div>

            {jsonOutput && (
              <div className="relative">
                <textarea
                  value={jsonOutput}
                  readOnly
                  className="input-field w-full h-20 sm:h-24 resize-none text-xs sm:text-sm bg-dark-input/50"
                />
                <button
                  onClick={() => copyToClipboard(jsonOutput)}
                  className="absolute top-2 right-2 btn-secondary text-xs px-2 py-1"
                >
                  <Copy className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* String Utility */}
        <div className="glass-morphism rounded-xl p-4 sm:p-6 card-hover">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold">String</h3>
          </div>

          <div className="space-y-3">
            <textarea
              value={stringInput}
              onChange={(e) => setStringInput(e.target.value)}
              placeholder="Enter string to escape/unescape..."
              className="input-field w-full h-20 sm:h-24 resize-none text-xs sm:text-sm"
            />
            
            <div className="flex gap-2">
              <button
                onClick={handleStringEscape}
                className="btn-secondary text-xs sm:text-sm flex-1"
              >
                Escape
              </button>
              <button
                onClick={handleStringUnescape}
                className="btn-secondary text-xs sm:text-sm flex-1"
              >
                Unescape
              </button>
            </div>

            {stringOutput && (
              <div className="relative">
                <textarea
                  value={stringOutput}
                  readOnly
                  className="input-field w-full h-20 sm:h-24 resize-none text-xs sm:text-sm bg-dark-input/50"
                />
                <button
                  onClick={() => copyToClipboard(stringOutput)}
                  className="absolute top-2 right-2 btn-secondary text-xs px-2 py-1"
                >
                  <Copy className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* UUID Generator */}
        <div className="glass-morphism rounded-xl p-4 sm:p-6 card-hover">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold">UUID</h3>
          </div>

          <div className="space-y-3">
            <button
              onClick={generateUUID}
              className="btn-primary w-full text-xs sm:text-sm"
            >
              Generate UUID
            </button>

            {uuidOutput && (
              <div className="relative">
                <textarea
                  value={uuidOutput}
                  readOnly
                  className="input-field w-full h-20 sm:h-24 resize-none text-xs sm:text-sm bg-dark-input/50"
                />
                <button
                  onClick={() => copyToClipboard(uuidOutput)}
                  className="absolute top-2 right-2 btn-secondary text-xs px-2 py-1"
                >
                  <Copy className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
