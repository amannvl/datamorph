export type InputFormat = 
  | 'json'
  | 'yaml'
  | 'xml'
  | 'toml'
  | 'csv'
  | 'ini'
  | 'javascript'
  | 'typescript'
  | 'auto'

export type OutputFormat = 
  | InputFormat
  | 'golang-struct'
  | 'python-dataclass'
  | 'python-pydantic'
  | 'java-pojo'
  | 'csharp-class'
  | 'php-array'
  | 'php-class'
  | 'ruby-hash'
  | 'kotlin-dataclass'
  | 'swift-struct'
  | 'rust-struct'
  | 'sql-schema'
  | 'bson'
  | 'minified-json'
  | 'prettified-json'
  | 'prettified-yaml'
  | 'base64-encoded'
  | 'base64-decoded'
  | 'url-encoded'
  | 'url-decoded'
  | 'timestamp-to-date'
  | 'date-to-timestamp'

export interface ConversionHistory {
  id: string
  inputFormat: InputFormat
  outputFormat: OutputFormat
  input: string
  output: string
  timestamp: number
}

export interface FavoriteFormat {
  format: string
  timestamp: number
}

export interface ConversionResult {
  success: boolean
  data?: string
  error?: string
}

export interface FormatInfo {
  name: string
  description: string
  example: string
  category: 'data' | 'code' | 'utility'
}
