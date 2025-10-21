#!/bin/bash

# AWS-friendly build script
set -e

echo "Starting build process..."

# Clean install without force flag
echo "Installing dependencies..."
npm ci --only=production

# Build the application
echo "Building application..."
npm run build

echo "Build completed successfully!"
