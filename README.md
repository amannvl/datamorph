# DataMorph

Beautiful, modern developer utility for data type and format conversions across programming languages.

## 🚀 Features

- **Universal Data Conversion**: Convert between JSON, YAML, XML, TOML, CSV, INI, and more
- **Multi-Language Code Generation**: Generate type definitions and data structures for Go, Python, TypeScript, Java, C#, PHP, Ruby, Kotlin, Swift, Rust, and SQL
- **Quick Utilities**: Base64 encode/decode, URL encode/decode, timestamp conversion, string escaping, UUID generation
- **Auto-Detection**: Automatically detects input format for seamless conversion
- **Premium Dark UI**: Beautiful, modern interface inspired by Vercel, Raycast, and Linear
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Local Storage**: Save conversion history and favorite formats
- **Client-Side Processing**: All conversions happen in your browser for privacy
- **No Server Required**: Static site that can be deployed anywhere

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Parsing**: js-yaml, fast-xml-parser, papaparse, toml

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Setup

```bash
# Clone the repository
git clone <repository-url>
cd type-conversion

# Install dependencies
make install

# Run development server
make dev

# Build for production
make build

# Preview production build
make preview

# Clean build artifacts
make clean
```

## 🚀 Deployment

### Hostinger Deployment

1. **Build the project**:
   ```bash
   make build
   ```

2. **Upload to Hostinger**:
   - Connect to your Hostinger account via FTP or File Manager
   - Navigate to `public_html` directory
   - Upload all contents from the `dist/` folder to `public_html/`
   - Ensure the folder structure is maintained

3. **Access your site**:
   - Visit `https://yourdomain.com` to see your deployed DataMorph instance

### Manual Deployment

The project builds to static files that can be deployed anywhere:

```bash
# Build
npm run build

# The dist/ folder contains:
# - index.html (main entry point)
# - assets/ (CSS, JS, and other assets)
```

Deploy the `dist/` folder to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Any web server with static file hosting

## 🎯 Supported Formats

### Data Formats
- **JSON** - JavaScript Object Notation
- **YAML** - YAML Ain't Markup Language  
- **XML** - eXtensible Markup Language
- **TOML** - Tom's Obvious, Minimal Language
- **CSV** - Comma-Separated Values
- **INI** - Configuration file format
- **BSON** - Binary JSON representation

### Code Generation
- **Go** - Structs with JSON/YAML tags
- **Python** - Dataclasses and Pydantic models
- **TypeScript** - Interfaces and types
- **Java** - POJO classes
- **C#** - Classes with properties
- **PHP** - Arrays and classes
- **Ruby** - Hash objects
- **Kotlin** - Data classes
- **Swift** - Structs
- **Rust** - Structs
- **SQL** - Database schema approximation

### Utilities
- **JSON** - Minify/Prettify
- **YAML** - Prettify
- **Base64** - Encode/Decode
- **URL** - Encode/Decode
- **Timestamp** - Convert to/from date
- **String** - Escape/Unescape
- **UUID** - Generator

## 🎨 UI Features

- **Glass Morphism**: Modern frosted glass effects
- **Dark Theme**: Easy on the eyes dark mode
- **Smooth Animations**: Subtle transitions and micro-interactions
- **Responsive Layout**: Mobile-first design
- **Syntax Highlighting**: Code-friendly display
- **Copy & Download**: Easy output sharing
- **Sample Data**: Quick testing with example inputs
- **Error Handling**: Clear error messages and validation
- **Loading States**: Smooth loading indicators
- **Keyboard Shortcuts**: Enhanced accessibility

## 🔧 Development

### Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx
│   ├── ConversionWorkspace.tsx
│   ├── QuickUtilities.tsx
│   ├── SupportedFormats.tsx
│   └── Footer.tsx
├── utils/
│   └── conversion.ts    # Core conversion logic
├── types.ts            # TypeScript type definitions
├── App.tsx            # Main App component
├── main.tsx           # Entry point
└── index.css          # Global styles
```

### Available Scripts

- `make install` - Install dependencies
- `make dev` - Start development server (http://localhost:3000)
- `make build` - Build for production
- `make preview` - Preview production build locally
- `make clean` - Clean build artifacts
- `make deploy` - Show deployment instructions
- `make setup` - First-time setup
- `make help` - Show available commands

### Adding New Formats

1. Update `types.ts` with new format types
2. Add conversion logic in `utils/conversion.ts`
3. Update format lists in `ConversionWorkspace.tsx`
4. Add sample data if needed
5. Update UI components as required

## 🌟 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Vite](https://vitejs.dev/) - Build tool
- [React](https://reactjs.org/) - UI framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Lucide](https://lucide.dev/) - Icon library
- [js-yaml](https://github.com/nodeca/js-yaml) - YAML parser
- [fast-xml-parser](https://github.com/NaturalIntelligence/fast-xml-parser) - XML parser
- [Papa Parse](https://www.papaparse.com/) - CSV parser

## 📞 Support

If you encounter any issues or have questions:

1. Check the [FAQ](#faq) section
2. Search existing [GitHub Issues](../../issues)
3. Create a new issue with detailed information
4. Include sample data that reproduces the issue

## FAQ

### Q: Does this work offline?
A: Yes! All processing happens client-side in your browser.

### Q: Is my data secure?
A: Absolutely. No data is sent to any server. Everything stays in your browser.

### Q: Can I add custom formats?
A: Yes! The codebase is modular and extensible. See the development section.

### Q: What browsers are supported?
A: All modern browsers supporting ES2020+ (Chrome 88+, Firefox 85+, Safari 14+).

### Q: How large can the input data be?
A: Limited by your browser's memory. Generally works well with files up to a few MB.

---

**Built with ❤️ for developers who value efficiency and beautiful tools.**
