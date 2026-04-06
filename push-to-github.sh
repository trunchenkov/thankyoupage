#!/bin/bash

# Quick Push to GitHub Script
# Run this after creating your GitHub repository

echo "🚀 MyPulse Thank You Page - Push to GitHub"
echo "==========================================="
echo ""

# Check if in correct directory
if [ ! -f "index.html" ] || [ ! -f "utm-tracker.js" ]; then
    echo "❌ Error: Please run this script from the thankyou-page directory"
    exit 1
fi

echo "Enter your GitHub repository URL:"
echo "Example: https://github.com/username/mypulse-thankyou-page.git"
read -p "Repository URL: " REPO_URL

if [ -z "$REPO_URL" ]; then
    echo "❌ Error: Repository URL cannot be empty"
    exit 1
fi

echo ""
echo "📋 Summary:"
echo "  Repository: $REPO_URL"
echo "  Branch: main"
echo "  Commits: 4"
echo ""
read -p "Continue? (y/n): " CONFIRM

if [ "$CONFIRM" != "y" ] && [ "$CONFIRM" != "Y" ]; then
    echo "❌ Cancelled"
    exit 0
fi

echo ""
echo "🔗 Adding remote..."
git remote add origin "$REPO_URL"

if [ $? -ne 0 ]; then
    echo "⚠️  Remote already exists. Updating..."
    git remote set-url origin "$REPO_URL"
fi

echo "✅ Remote configured"
echo ""
echo "📤 Pushing to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo ""
    echo "🌐 View your repository:"
    echo "   ${REPO_URL%.git}"
    echo ""
    echo "📝 Next steps:"
    echo "   1. Visit your repository on GitHub"
    echo "   2. Enable GitHub Pages (optional)"
    echo "   3. Add repository description and topics"
else
    echo ""
    echo "❌ Push failed. Please check your credentials and try again."
    echo ""
    echo "Manual push command:"
    echo "   git push -u origin main"
fi
