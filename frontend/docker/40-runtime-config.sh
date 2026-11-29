#!/bin/sh
# Writes the backend URL into config.js when the container starts,
# so the same image works locally, in Compose and on Render.
echo "window.__API_URL__ = \"${API_URL:-http://localhost:5000}\";" > /usr/share/nginx/html/config.js
