#!/bin/bash

# ============================================================================
# DEPLOYMENT SCRIPT - GitHub & Netlify Setup
# ============================================================================
# This script automates the deployment process to GitHub and Netlify
# Usage: bash deploy.sh
# ============================================================================

set -e  # Exit on error

echo "🚀 Landing Page - GitHub & Netlify Deployment"
echo "=============================================="
echo ""

# Step 1: Verify project structure
echo "📋 Checking project structure..."
if [ ! -f "package.json" ] || [ ! -f "netlify.toml" ]; then
    echo "❌ Error: Missing package.json or netlify.toml"
    exit 1
fi
echo "✅ Project structure verified"
echo ""

# Step 2: Install dependencies
echo "📦 Installing dependencies..."
npm ci
echo "✅ Dependencies installed"
echo ""

# Step 3: Build project
echo "🔨 Building project..."
npm run build
echo "✅ Build completed (dist/ folder created)"
echo ""

# Step 4: Initialize Git (if not already done)
if [ ! -d ".git" ]; then
    echo "🔄 Initializing Git repository..."
    git init
    git config user.email "your-email@example.com"
    git config user.name "Your Name"
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already exists"
fi
echo ""

# Step 5: Commit changes
echo "📝 Staging and committing files..."
git add .
git commit -m "Initial commit: Professional GSAP landing page with Netlify config" || true
echo "✅ Files committed"
echo ""

# Step 6: Display GitHub setup instructions
echo "🐙 NEXT STEPS - GitHub Setup:"
echo "================================"
echo "1. Go to: https://github.com/new"
echo "2. Repository name: landing-page"
echo "3. Choose: Public"
echo "4. Click: Create repository"
echo ""
echo "5. Run these commands (replace YOUR-USERNAME):"
echo "   git remote add origin https://github.com/YOUR-USERNAME/landing-page.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""

# Step 7: Display Netlify setup instructions
echo "🚀 NEXT STEPS - Netlify Setup:"
echo "=============================="
echo "1. Go to: https://netlify.com"
echo "2. Click: New site from Git"
echo "3. Authorize GitHub & select your repository"
echo "4. Build settings will auto-fill from netlify.toml"
echo "5. Click: Deploy site"
echo ""
echo "Your site will be live at: https://your-site-name.netlify.app"
echo ""

echo "✨ Setup complete!"
echo "📚 For detailed instructions, see: DEPLOY.md"
