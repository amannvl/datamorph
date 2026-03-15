import yaml from 'js-yaml'
import TOML from 'toml'
import { XMLParser, XMLBuilder } from 'fast-xml-parser'
import Papa from 'papaparse'
import { InputFormat, OutputFormat, ConversionResult } from '../types'

export class DataConverter {
  private static xmlParser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '@_'
  })
  
  private static xmlBuilder = new XMLBuilder({
    ignoreAttributes: false,
    attributeNamePrefix: '@_',
    format: true
  })

  static detectFormat(input: string): InputFormat {
    const trimmed = input.trim()
    
    // JSON detection
    if ((trimmed.startsWith('{') && trimmed.endsWith('}')) || 
        (trimmed.startsWith('[') && trimmed.endsWith(']'))) {
      try {
        JSON.parse(trimmed)
        return 'json'
      } catch {}
    }
    
    // YAML detection
    if (trimmed.includes(':') && !trimmed.includes('<')) {
      try {
        yaml.load(trimmed)
        return 'yaml'
      } catch {}
    }
    
    // XML detection
    if (trimmed.startsWith('<')) {
      return 'xml'
    }
    
    // TOML detection
    if (trimmed.includes('[') && trimmed.includes('=')) {
      try {
        TOML.parse(trimmed)
        return 'toml'
      } catch {}
    }
    
    // CSV detection
    if (trimmed.includes(',') && trimmed.split('\n').length > 1) {
      return 'csv'
    }
    
    // INI detection
    if (trimmed.includes('[') && trimmed.includes('=') && !trimmed.includes('{')) {
      return 'ini'
    }
    
    // JavaScript detection
    if (trimmed.includes('const ') || trimmed.includes('let ') || trimmed.includes('var ')) {
      return 'javascript'
    }
    
    return 'json' // Default
  }

  static parseInput(input: string, format: InputFormat): any {
    const trimmed = input.trim()
    
    try {
      switch (format) {
        case 'json':
          return JSON.parse(trimmed)
        
        case 'yaml':
          return yaml.load(trimmed)
        
        case 'xml':
          return this.xmlParser.parse(trimmed)
        
        case 'toml':
          return TOML.parse(trimmed)
        
        case 'csv':
          const result = Papa.parse(trimmed, {
            header: true,
            skipEmptyLines: true,
            dynamicTyping: true
          })
          return result.data
        
        case 'ini':
          return this.parseINI(trimmed)
        
        case 'javascript':
          // Simple JavaScript object parsing
          const match = trimmed.match(/(?:const|let|var)\s+\w+\s*=\s*({.*?});?\s*$/s)
          if (match) {
            return JSON.parse(match[1])
          }
          throw new Error('Invalid JavaScript object format')
        
        case 'typescript':
          // Similar to JavaScript for parsing
          const tsMatch = trimmed.match(/(?:const|let|var)\s+\w+\s*:\s*\w+\s*=\s*({.*?});?\s*$/s)
          if (tsMatch) {
            return JSON.parse(tsMatch[1])
          }
          throw new Error('Invalid TypeScript object format')
        
        case 'auto':
          const detected = this.detectFormat(input)
          return this.parseInput(input, detected)
        
        default:
          throw new Error(`Unsupported input format: ${format}`)
      }
    } catch (error) {
      throw new Error(`Failed to parse ${format}: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  static convert(data: any, outputFormat: OutputFormat): ConversionResult {
    try {
      switch (outputFormat) {
        case 'json':
          return { success: true, data: JSON.stringify(data, null, 2) }
        
        case 'minified-json':
          return { success: true, data: JSON.stringify(data) }
        
        case 'yaml':
        case 'prettified-yaml':
          return { success: true, data: yaml.dump(data, { indent: 2 }) }
        
        case 'xml':
          return { success: true, data: this.xmlBuilder.build(data) }
        
        case 'toml':
          return { success: true, data: JSON.stringify(data, null, 2) }
        
        case 'csv':
          if (Array.isArray(data)) {
            const csv = Papa.unparse(data)
            return { success: true, data: csv }
          }
          throw new Error('CSV output requires array data')
        
        case 'ini':
          return { success: true, data: this.toINI(data) }
        
        case 'javascript':
          return { success: true, data: `const data = ${JSON.stringify(data, null, 2)};` }
        
        case 'typescript':
          return { success: true, data: `const data: any = ${JSON.stringify(data, null, 2)};` }
        
        case 'golang-struct':
          return { success: true, data: this.generateGoStruct(data) }
        
        case 'python-dataclass':
          return { success: true, data: this.generatePythonDataclass(data) }
        
        case 'python-pydantic':
          return { success: true, data: this.generatePydanticModel(data) }
        
        case 'java-pojo':
          return { success: true, data: this.generateJavaPOJO(data) }
        
        case 'csharp-class':
          return { success: true, data: this.generateCSharpClass(data) }
        
        case 'php-array':
          return { success: true, data: this.generatePHPArray(data) }
        
        case 'php-class':
          return { success: true, data: this.generatePHPClass(data) }
        
        case 'ruby-hash':
          return { success: true, data: this.generateRubyHash(data) }
        
        case 'kotlin-dataclass':
          return { success: true, data: this.generateKotlinDataClass(data) }
        
        case 'swift-struct':
          return { success: true, data: this.generateSwiftStruct(data) }
        
        case 'rust-struct':
          return { success: true, data: this.generateRustStruct(data) }
        
        case 'sql-schema':
          return { success: true, data: this.generateSQLSchema(data) }
        
        case 'bson':
          return { success: true, data: this.generateBSONView(data) }
        
        case 'base64-encoded':
          return { success: true, data: btoa(unescape(encodeURIComponent(JSON.stringify(data)))) }
        
        case 'base64-decoded':
          try {
            const decoded = decodeURIComponent(escape(atob(data.toString())))
            return { success: true, data: JSON.stringify(JSON.parse(decoded), null, 2) }
          } catch {
            return { success: true, data: decodeURIComponent(escape(atob(data.toString()))) }
          }
        
        case 'url-encoded':
          return { success: true, data: encodeURIComponent(JSON.stringify(data)) }
        
        case 'url-decoded':
          try {
            const decoded = decodeURIComponent(data.toString())
            return { success: true, data: JSON.stringify(JSON.parse(decoded), null, 2) }
          } catch {
            return { success: true, data: decodeURIComponent(data.toString()) }
          }
        
        case 'timestamp-to-date':
          return { success: true, data: this.timestampToDate(data) }
        
        case 'date-to-timestamp':
          return { success: true, data: this.dateToTimestamp(data) }
        
        default:
          throw new Error(`Unsupported output format: ${outputFormat}`)
      }
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown conversion error' 
      }
    }
  }

  private static parseINI(data: string): any {
    const result: any = {}
    const lines = data.split('\n')
    let currentSection = result

    for (const line of lines) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith(';')) continue

      if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
        const section = trimmed.slice(1, -1)
        result[section] = {}
        currentSection = result[section]
      } else if (trimmed.includes('=')) {
        const [key, ...valueParts] = trimmed.split('=')
        const value = valueParts.join('=').trim()
        currentSection[key.trim()] = value
      }
    }

    return result
  }

  private static toINI(data: any): string {
    let result = ''
    
    if (data && typeof data === 'object') {
      for (const [key, value] of Object.entries(data)) {
        if (typeof value === 'object' && !Array.isArray(value) && value !== null) {
          result += `[${key}]\n`
          for (const [subKey, subValue] of Object.entries(value)) {
            result += `${subKey} = ${subValue}\n`
          }
          result += '\n'
        } else {
          result += `${key} = ${value}\n`
        }
      }
    }
    
    return result
  }

  private static generateGoStruct(data: any, structName = 'Data'): string {
    const fields = this.generateFields(data, 'go')
    return `type ${structName} struct {\n${fields}\n}`
  }

  private static generatePythonDataclass(data: any, className = 'Data'): string {
    const fields = this.generateFields(data, 'python-dataclass')
    return `from dataclasses import dataclass\nfrom typing import Any, Optional, List, Dict\n\n@dataclass\nclass ${className}:\n${fields}`
  }

  private static generatePydanticModel(data: any, modelName = 'Data'): string {
    const fields = this.generateFields(data, 'pydantic')
    return `from pydantic import BaseModel\nfrom typing import Any, Optional, List, Dict\n\nclass ${modelName}(BaseModel):\n${fields}`
  }

  private static generateJavaPOJO(data: any, className = 'Data'): string {
    const fields = this.generateFields(data, 'java')
    return `public class ${className} {\n${fields}\n}`
  }

  private static generateCSharpClass(data: any, className = 'Data'): string {
    const fields = this.generateFields(data, 'csharp')
    return `using System;\nusing System.Collections.Generic;\n\npublic class ${className}\n{\n${fields}\n}`
  }

  private static generatePHPArray(data: any): string {
    return `<?php\nreturn ${this.generatePHPArrayValue(data)};\n`
  }

  private static generatePHPClass(data: any, className = 'Data'): string {
    const fields = this.generateFields(data, 'php-class')
    return `<?php\nclass ${className}\n{\n${fields}\n}`
  }

  private static generateRubyHash(data: any): string {
    return this.generateRubyValue(data)
  }

  private static generateKotlinDataClass(data: any, className = 'Data'): string {
    const fields = this.generateFields(data, 'kotlin')
    return `data class ${className}(\n${fields}\n)`
  }

  private static generateSwiftStruct(data: any, structName = 'Data'): string {
    const fields = this.generateFields(data, 'swift')
    return `struct ${structName} {\n${fields}\n}`
  }

  private static generateRustStruct(data: any, structName = 'Data'): string {
    const fields = this.generateFields(data, 'rust')
    return `struct ${structName} {\n${fields}\n}`
  }

  private static generateSQLSchema(data: any, tableName = 'data'): string {
    const fields = this.generateFields(data, 'sql')
    return `CREATE TABLE ${tableName} (\n${fields}\n);`
  }

  private static generateBSONView(data: any): string {
    return JSON.stringify(data, null, 2)
  }

  private static generateFields(data: any, language: string): string {
    const fields: string[] = []
    
    if (data && typeof data === 'object') {
      for (const [key, value] of Object.entries(data)) {
        const fieldName = this.formatFieldName(key, language)
        let fieldType = this.inferType(value, language)
        
        if (language === 'go') {
          fields.push(`    ${fieldName} ${fieldType} \`json:"${key}"\``)
        } else if (language === 'python-dataclass' || language === 'pydantic') {
          fields.push(`    ${fieldName}: ${fieldType}`)
        } else if (language === 'java') {
          fields.push(`    private ${fieldType} ${fieldName};`)
        } else if (language === 'csharp') {
          fields.push(`    public ${fieldType} ${fieldName} { get; set; }`)
        } else if (language === 'php-class') {
          fields.push(`    public $${fieldName};`)
        } else if (language === 'kotlin') {
          fields.push(`    val ${fieldName}: ${fieldType},`)
        } else if (language === 'swift') {
          fields.push(`    let ${fieldName}: ${fieldType}`)
        } else if (language === 'rust') {
          fields.push(`    ${fieldName}: ${fieldType},`)
        } else if (language === 'sql') {
          fields.push(`    ${key} ${fieldType},`)
        }
      }
    }
    
    return fields.join('\n')
  }

  private static formatFieldName(name: string, language: string): string {
    if (language === 'java' || language === 'csharp' || language === 'php-class') {
      return name.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase())
    }
    return name
  }

  private static inferType(value: any, language: string): string {
    const type = typeof value
    
    if (value === null || value === undefined) {
      if (language === 'go') return 'interface{}'
      if (language === 'python-dataclass' || language === 'pydantic') return 'Any'
      if (language === 'java') return 'Object'
      if (language === 'csharp') return 'object'
      if (language === 'php-class') return 'mixed'
      if (language === 'kotlin') return 'Any?'
      if (language === 'swift') return 'Any?'
      if (language === 'rust') return 'Option<Value>'
      if (language === 'sql') return 'TEXT'
      return 'any'
    }
    
    if (type === 'string') {
      if (language === 'go') return 'string'
      if (language === 'python-dataclass' || language === 'pydantic') return 'str'
      if (language === 'java') return 'String'
      if (language === 'csharp') return 'string'
      if (language === 'php-class') return 'string'
      if (language === 'kotlin') return 'String'
      if (language === 'swift') return 'String'
      if (language === 'rust') return 'String'
      if (language === 'sql') return 'TEXT'
      return 'string'
    }
    
    if (type === 'number') {
      if (Number.isInteger(value)) {
        if (language === 'go') return 'int'
        if (language === 'python-dataclass' || language === 'pydantic') return 'int'
        if (language === 'java') return 'Integer'
        if (language === 'csharp') return 'int'
        if (language === 'php-class') return 'int'
        if (language === 'kotlin') return 'Int'
        if (language === 'swift') return 'Int'
        if (language === 'rust') return 'i64'
        if (language === 'sql') return 'INTEGER'
        return 'number'
      } else {
        if (language === 'go') return 'float64'
        if (language === 'python-dataclass' || language === 'pydantic') return 'float'
        if (language === 'java') return 'Double'
        if (language === 'csharp') return 'double'
        if (language === 'php-class') return 'float'
        if (language === 'kotlin') return 'Double'
        if (language === 'swift') return 'Double'
        if (language === 'rust') return 'f64'
        if (language === 'sql') return 'DECIMAL'
        return 'number'
      }
    }
    
    if (type === 'boolean') {
      if (language === 'go') return 'bool'
      if (language === 'python-dataclass' || language === 'pydantic') return 'bool'
      if (language === 'java') return 'Boolean'
      if (language === 'csharp') return 'bool'
      if (language === 'php-class') return 'bool'
      if (language === 'kotlin') return 'Boolean'
      if (language === 'swift') return 'Bool'
      if (language === 'rust') return 'bool'
      if (language === 'sql') return 'BOOLEAN'
      return 'boolean'
    }
    
    if (Array.isArray(value)) {
      if (language === 'go') return '[]interface{}'
      if (language === 'python-dataclass' || language === 'pydantic') return 'List[Any]'
      if (language === 'java') return 'List<Object>'
      if (language === 'csharp') return 'List<object>'
      if (language === 'php-class') return 'array'
      if (language === 'kotlin') return 'List<Any>'
      if (language === 'swift') return '[Any]'
      if (language === 'rust') return 'Vec<Value>'
      if (language === 'sql') return 'TEXT' // JSON string
      return 'any[]'
    }
    
    if (type === 'object') {
      if (language === 'go') return 'map[string]interface{}'
      if (language === 'python-dataclass' || language === 'pydantic') return 'Dict[str, Any]'
      if (language === 'java') return 'Map<String, Object>'
      if (language === 'csharp') return 'Dictionary<string, object>'
      if (language === 'php-class') return 'array'
      if (language === 'kotlin') return 'Map<String, Any>'
      if (language === 'swift') return '[String: Any]'
      if (language === 'rust') return 'HashMap<String, Value>'
      if (language === 'sql') return 'TEXT' // JSON string
      return 'object'
    }
    
    return 'any'
  }

  private static generatePHPArrayValue(data: any): string {
    if (Array.isArray(data)) {
      const items = data.map(item => this.generatePHPArrayValue(item))
      return `[${items.join(', ')}]`
    } else if (typeof data === 'object' && data !== null) {
      const pairs = Object.entries(data).map(([key, value]) => 
        `'${key}' => ${this.generatePHPArrayValue(value)}`
      )
      return `[${pairs.join(', ')}]`
    } else if (typeof data === 'string') {
      return `'${data}'`
    } else {
      return String(data)
    }
  }

  private static generateRubyValue(data: any, indent = 0): string {
    const spaces = '  '.repeat(indent)
    
    if (Array.isArray(data)) {
      const items = data.map(item => this.generateRubyValue(item, indent + 1))
      return `[\n${items.join(",\n")}\n${spaces}]`
    } else if (typeof data === 'object' && data !== null) {
      const pairs = Object.entries(data).map(([key, value]) => 
        `${spaces}  ${key}: ${this.generateRubyValue(value, indent + 1)}`
      )
      return `{\n${pairs.join(",\n")}\n${spaces}}`
    } else if (typeof data === 'string') {
      return `"${data}"`
    } else {
      return String(data)
    }
  }

  private static timestampToDate(data: any): string {
    const timestamp = typeof data === 'number' ? data : parseInt(data.toString())
    const date = new Date(timestamp * 1000)
    return date.toISOString()
  }

  private static dateToTimestamp(data: any): string {
    const date = new Date(data)
    return Math.floor(date.getTime() / 1000).toString()
  }
}
