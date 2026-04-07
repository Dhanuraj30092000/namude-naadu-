$ErrorActionPreference = "Stop"

Write-Host "Initializing Nadu Nammude Brain (ChromaDB Vector Database)..." -ForegroundColor Cyan

# Check for Python
if (-not (Get-Command "python" -ErrorAction SilentlyContinue)) {
    Write-Host "Error: Python is not installed. Please install Python to run ChromaDB locally." -ForegroundColor Red
    exit 1
}

# Ensure chromadb is installed
Write-Host "Ensuring chromadb python dependencies are installed..."
python -m pip install chromadb

# Start Chroma server
Write-Host "Localizing Python Scripts Path..."
$ScriptsPath = (python -m site --user-base) + "\Scripts"
$env:PATH += ";$ScriptsPath"

Write-Host "Starting Chroma Server on port 8000. Keep this window running in the background." -ForegroundColor Yellow
chroma run --path ./chroma_data --host localhost --port 8000
