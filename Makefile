.PHONY: install dev build preview clean help

# Default target
help:
	@echo "DataMorph - Developer Data Conversion Utility"
	@echo ""
	@echo "Available commands:"
	@echo "  install     Install dependencies"
	@echo "  dev         Run development server"
	@echo "  build       Build for production"
	@echo "  preview     Preview production build"
	@echo "  clean       Clean build artifacts"
	@echo "  help        Show this help message"

# Install dependencies
install:
	npm install

# Run development server
dev:
	npm run dev

# Build for production
build:
	npm run build

# Preview production build
preview:
	npm run preview

# Clean build artifacts
clean:
	rm -rf dist
	rm -rf node_modules/.cache

# Deploy to Hostinger (instructions)
deploy:
	@echo "To deploy to Hostinger:"
	@echo "1. Run 'make build' to create production build"
	@echo "2. Upload contents of 'dist/' folder to your public_html directory"
	@echo "3. Ensure the folder structure is maintained"
	@echo ""
	@echo "Example deployment:"
	@echo "  make build"
	@echo "  # Upload dist/* to public_html/"
	@echo ""

# Development setup (first time)
setup: install
	@echo "Setup complete! Run 'make dev' to start development."
