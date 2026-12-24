#!/bin/bash
set -e
cd /home/container

if [ ! -d node_modules ]; then
  npm install --legacy-peer-deps
fi

if [ -n "$LOGIN_METHOD" ]; then
  export LOGIN_METHOD
fi

exec npm start
