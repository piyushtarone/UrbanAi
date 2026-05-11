# Prepare deployment package for UrbanAI

Write-Host "Starting build process..." -ForegroundColor Cyan

# 1. Build Client
Write-Host "Building Client..." -ForegroundColor Yellow
Set-Location client
npm install
npm run build
Set-Location ..

# 2. Build Server (Bundled into one file!)
Write-Host "Bundling Server..." -ForegroundColor Yellow
Set-Location server
if (Test-Path dist) { Remove-Item -Recurse -Force dist }
# Use esbuild to bundle everything into a single index.js
npx esbuild server.ts --bundle --platform=node --outfile=dist/index.js --target=node20 --format=cjs
Set-Location ..

# 3. Create Deploy folder
Write-Host "Packaging files..." -ForegroundColor Yellow
if (Test-Path deploy) { Remove-Item -Recurse -Force deploy }
New-Item -ItemType Directory -Path deploy
New-Item -ItemType Directory -Path deploy/server/dist

# Copy Bundled Server
Copy-Item server/dist/index.js deploy/server/dist/

# Copy Client files
Copy-Item -Recurse client/dist deploy/client/

# Copy Root files
Copy-Item ecosystem.config.js deploy/
Copy-Item .env deploy/

# 4. Zip it up (No node_modules needed!)
Write-Host "Zipping package..." -ForegroundColor Yellow
if (Test-Path urbanai-deploy.zip) { Remove-Item urbanai-deploy.zip }
Compress-Archive -Path deploy/* -DestinationPath urbanai-deploy.zip

Write-Host "Success! Upload 'urbanai-deploy.zip' to your EC2 instance." -ForegroundColor Green
Write-Host "On EC2, just unzip and run: pm2 start ecosystem.config.js" -ForegroundColor Cyan
Write-Host "No 'npm install' needed on EC2!" -ForegroundColor Cyan
