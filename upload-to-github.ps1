# GitHub Upload Script for Support Ticket Management System
# Run this in PowerShell to push your code to GitHub

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "GitHub Upload Script" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Change to project directory
Write-Host "[1/9] Navigating to project directory..." -ForegroundColor Yellow
cd "d:\pcp full stack project"
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Cannot find project directory" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✓ Project directory confirmed" -ForegroundColor Green
Write-Host ""

# Initialize git
Write-Host "[2/9] Initializing git repository..." -ForegroundColor Yellow
git init
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to initialize git" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✓ Git initialized successfully" -ForegroundColor Green
Write-Host ""

# Configure git user
Write-Host "[3/9] Configuring git user..." -ForegroundColor Yellow
git config --global user.name "mritula2311"
git config --global user.email "mritula2311@gmail.com"
Write-Host "✓ Git user configured" -ForegroundColor Green
Write-Host ""

# Add all files
Write-Host "[4/9] Adding all files to git..." -ForegroundColor Yellow
git add .
Write-Host "✓ Files added successfully" -ForegroundColor Green
Write-Host ""

# Create commit
Write-Host "[5/9] Creating initial commit..." -ForegroundColor Yellow
git commit -m "Initial commit: Support Ticket Management System

- Full-stack application with React frontend and Express backend
- MongoDB Atlas integration with JWT authentication
- Role-based access control for Customers and Agents
- Complete API documentation in README.md
- Ready for production deployment

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to create commit" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✓ Commit created successfully" -ForegroundColor Green
Write-Host ""

# Add remote repository
Write-Host "[6/9] Adding remote repository..." -ForegroundColor Yellow
git remote add origin https://github.com/mritula2311/support-ticket-management-system.git
if ($LASTEXITCODE -ne 0) {
    Write-Host "Remote might already exist, updating..." -ForegroundColor Yellow
    git remote set-url origin https://github.com/mritula2311/support-ticket-management-system.git
}
Write-Host "✓ Remote repository added" -ForegroundColor Green
Write-Host ""

# Rename branch to main
Write-Host "[7/9] Renaming branch to main..." -ForegroundColor Yellow
git branch -M main
Write-Host "✓ Branch renamed to main" -ForegroundColor Green
Write-Host ""

# Push to GitHub
Write-Host "[8/9] Pushing code to GitHub..." -ForegroundColor Yellow
Write-Host "Note: You may be prompted for GitHub credentials" -ForegroundColor Cyan
Write-Host ""
git push -u origin main

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "Error: Failed to push to GitHub" -ForegroundColor Red
    Write-Host ""
    Write-Host "Possible solutions:" -ForegroundColor Yellow
    Write-Host "1. Check your GitHub credentials" -ForegroundColor Gray
    Write-Host "2. Use Personal Access Token instead of password" -ForegroundColor Gray
    Write-Host "3. Ensure the repository exists and you have permission" -ForegroundColor Gray
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "============================================" -ForegroundColor Green
Write-Host "[9/9] SUCCESS!" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green
Write-Host ""
Write-Host "Your code has been successfully uploaded to GitHub!" -ForegroundColor Green
Write-Host ""
Write-Host "Repository URL: https://github.com/mritula2311/support-ticket-management-system" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Visit the GitHub URL to verify your files are there" -ForegroundColor Gray
Write-Host "2. Deploy backend to Render (see README.md - Step 2)" -ForegroundColor Gray
Write-Host "3. Deploy frontend to Vercel (see README.md - Step 3)" -ForegroundColor Gray
Write-Host "4. Update README.md with live deployment URLs" -ForegroundColor Gray
Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

Read-Host "Press Enter to exit"
