#!/bin/bash

# Rent-A-Drive Setup Verification Script
# This script verifies that the project is properly set up

echo "🚗 Rent-A-Drive - Setup Verification"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Counters
PASSED=0
FAILED=0

# Function to check and report
check() {
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✅ PASS${NC}: $2"
        ((PASSED++))
    else
        echo -e "${RED}❌ FAIL${NC}: $2"
        ((FAILED++))
    fi
}

echo "📁 Checking Project Structure..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check main directories
[ -d "backend" ]; check $? "Backend directory exists"
[ -d "frontend" ]; check $? "Frontend directory exists"
[ -d "backend/src" ]; check $? "Backend src directory exists"
[ -d "frontend/src" ]; check $? "Frontend src directory exists"

echo ""
echo "📄 Checking Backend Files..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check backend files
[ -f "backend/package.json" ]; check $? "Backend package.json exists"
[ -f "backend/.env.example" ]; check $? "Backend .env.example exists"
[ -f "backend/src/index.js" ]; check $? "Backend index.js exists"
[ -f "backend/src/seed.js" ]; check $? "Seed script exists"
[ -d "backend/src/models" ]; check $? "Models directory exists"
[ -d "backend/src/controllers" ]; check $? "Controllers directory exists"
[ -d "backend/src/routes" ]; check $? "Routes directory exists"

echo ""
echo "📄 Checking Frontend Files..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check frontend files
[ -f "frontend/package.json" ]; check $? "Frontend package.json exists"
[ -f "frontend/.env.example" ]; check $? "Frontend .env.example exists"
[ -f "frontend/src/App.jsx" ]; check $? "App.jsx exists"
[ -f "frontend/src/main.jsx" ]; check $? "main.jsx exists"
[ -d "frontend/src/components" ]; check $? "Components directory exists"
[ -d "frontend/src/pages" ]; check $? "Pages directory exists"
[ -d "frontend/src/services" ]; check $? "Services directory exists"

echo ""
echo "📚 Checking Documentation..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check documentation
[ -f "README.md" ]; check $? "Main README exists"
[ -f "QUICK_START.md" ]; check $? "Quick Start guide exists"
[ -f "TESTING_GUIDE.md" ]; check $? "Testing guide exists"
[ -f "IMPLEMENTATION_SUMMARY.md" ]; check $? "Implementation summary exists"
[ -f "backend/README.md" ]; check $? "Backend README exists"
[ -f "frontend/README.md" ]; check $? "Frontend README exists"

echo ""
echo "🔧 Checking Configuration..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check if .env files exist (should be created from .example)
if [ -f "backend/.env" ]; then
    echo -e "${GREEN}✅ PASS${NC}: Backend .env file exists"
    ((PASSED++))
else
    echo -e "${YELLOW}⚠️  WARN${NC}: Backend .env file not found (run: cp backend/.env.example backend/.env)"
fi

if [ -f "frontend/.env" ]; then
    echo -e "${GREEN}✅ PASS${NC}: Frontend .env file exists"
    ((PASSED++))
else
    echo -e "${YELLOW}⚠️  WARN${NC}: Frontend .env file not found (run: cp frontend/.env.example frontend/.env)"
fi

echo ""
echo "📦 Checking Dependencies..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check if node_modules exist
if [ -d "backend/node_modules" ]; then
    echo -e "${GREEN}✅ PASS${NC}: Backend dependencies installed"
    ((PASSED++))
else
    echo -e "${YELLOW}⚠️  WARN${NC}: Backend dependencies not installed (run: cd backend && npm install)"
fi

if [ -d "frontend/node_modules" ]; then
    echo -e "${GREEN}✅ PASS${NC}: Frontend dependencies installed"
    ((PASSED++))
else
    echo -e "${YELLOW}⚠️  WARN${NC}: Frontend dependencies not installed (run: cd frontend && npm install)"
fi

echo ""
echo "🎨 Checking Assets..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

[ -d "frontend/src/assets" ]; check $? "Assets directory exists"
[ -d "frontend/src/assets/cars" ]; check $? "Cars assets directory exists"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📊 Verification Summary"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "  ${GREEN}Passed: $PASSED${NC}"
echo -e "  ${RED}Failed: $FAILED${NC}"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}🎉 All checks passed! Project is properly set up.${NC}"
    echo ""
    echo "Next steps:"
    echo "1. Ensure MongoDB is running"
    echo "2. Configure .env files if not done"
    echo "3. Run: cd backend && npm run seed"
    echo "4. Run: cd backend && npm run dev (in one terminal)"
    echo "5. Run: cd frontend && npm run dev (in another terminal)"
    echo "6. Open: http://localhost:3000"
    echo ""
    exit 0
else
    echo -e "${RED}❌ Some checks failed. Please review the errors above.${NC}"
    echo ""
    exit 1
fi
