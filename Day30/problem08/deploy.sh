#!/bin/bash

# Build
npm run build

# Login to Vercel
vercel login

# Deploy
vercel

# Production deploy
vercel --prod
