#!/bin/bash
npm run build
cp dist/index.html dist/404.html
echo "✅ Build completo com 404.html criado!"
