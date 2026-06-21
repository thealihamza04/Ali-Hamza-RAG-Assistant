#!/bin/bash

set -e

ROOT="$(cd "$(dirname "$0")" && pwd)"

echo "=== Setting up RAG Chatbot ==="

# Backend: create venv and install dependencies
echo ""
echo ">>> Creating Python virtual environment..."
python3 -m venv "$ROOT/backend/.venv"

echo ">>> Installing Python backend dependencies..."
"$ROOT/backend/.venv/bin/pip" install --upgrade pip -q
"$ROOT/backend/.venv/bin/pip" install -r "$ROOT/backend/requirements.txt"

# Frontend dependencies
echo ""
echo ">>> Installing Node.js frontend dependencies..."
cd "$ROOT/frontend"
npm install

echo ""
echo "=== Setup complete! Run ./run.sh to start the app ==="
