#!/bin/bash

# Define colors for shell fallback
RED='\033[0;31m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Ensure we are in the correct directory (the directory containing this script)
cd "$(dirname "$0")"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Error: Node.js is not installed or not found in your PATH.${NC}"
    echo -e "${YELLOW}Please install Node.js (v20 or higher) to run BrainFuel.${NC}"
    echo -e "Download it from: ${CYAN}https://nodejs.org/${NC}"
    exit 1
fi

# Run the dev-check.js automated workspace starter
node scripts/dev-check.js "$@"
