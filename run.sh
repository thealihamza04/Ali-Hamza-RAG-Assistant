#!/bin/bash

set -e

ROOT="$(cd "$(dirname "$0")" && pwd)"

cleanup() {
  echo ""
  echo "Shutting down..."
  # Kill entire process groups to catch uvicorn reloader children
  kill -- -"$BACKEND_PID" -"$FRONTEND_PID" 2>/dev/null
  wait "$BACKEND_PID" "$FRONTEND_PID" 2>/dev/null
  # Make sure port 8000 is free
  fuser -k 8000/tcp 2>/dev/null || true
  echo "Done."
}
trap cleanup EXIT INT TERM

echo "=== Starting RAG Chatbot ==="

echo ">>> Starting backend..."
cd "$ROOT/backend"
# setsid puts uvicorn in its own process group so we can kill the whole tree
setsid .venv/bin/python -m uvicorn main:app --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

echo ">>> Starting frontend..."
cd "$ROOT/frontend"
setsid npm run dev &
FRONTEND_PID=$!

echo ""
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo "Press Ctrl+C to stop both servers."
echo ""

wait
