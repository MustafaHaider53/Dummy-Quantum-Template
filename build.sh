#!/bin/bash

# AWS Amplify build script for monorepo
set -e

echo "Starting monorepo build process..."

# Navigate to frontend directory
cd frontend

# Clean install dependencies
echo "Installing frontend dependencies..."
npm ci

# Build the frontend application
echo "Building frontend application..."
npm run build

echo "Build completed successfully!"
