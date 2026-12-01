#!/usr/bin/env bash

# Start Jekyll server
bundle exec jekyll serve &

# Store the server process ID
JEKYLL_PID=$!

# Wait until the server is ready
echo "Starting Jekyll server..."

until curl -s http://localhost:4000/ > /dev/null; do
    sleep 1
done

# Open website in default browser
start http://localhost:4000/

echo "Jekyll is running at http://localhost:4000/"
echo "Press Ctrl+C to stop the server."

# Keep script running while Jekyll runs
wait $JEKYLL_PID
