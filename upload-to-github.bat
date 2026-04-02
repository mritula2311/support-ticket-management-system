@echo off
REM GitHub Upload Script for Support Ticket Management System
REM This script will push your code to GitHub

echo.
echo ============================================
echo GitHub Upload Script
echo ============================================
echo.

REM Change to project directory
cd "d:\pcp full stack project"
if errorlevel 1 (
    echo Error: Cannot find project directory
    pause
    exit /b 1
)

echo [1/9] Project directory confirmed: d:\pcp full stack project
echo.

REM Initialize git
echo [2/9] Initializing git repository...
git init
if errorlevel 1 (
    echo Error: Failed to initialize git
    pause
    exit /b 1
)
echo Git initialized successfully
echo.

REM Configure git user
echo [3/9] Configuring git user...
git config --global user.name "mritula2311"
git config --global user.email "mritula2311@gmail.com"
echo Git user configured
echo.

REM Add all files
echo [4/9] Adding all files to git...
git add .
echo Files added successfully
echo.

REM Create commit
echo [5/9] Creating initial commit...
git commit -m "Initial commit: Support Ticket Management System

- Full-stack application with React frontend and Express backend
- MongoDB Atlas integration with JWT authentication
- Role-based access control for Customers and Agents
- Complete API documentation in README.md
- Ready for production deployment

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
if errorlevel 1 (
    echo Error: Failed to create commit
    pause
    exit /b 1
)
echo Commit created successfully
echo.

REM Add remote repository
echo [6/9] Adding remote repository...
git remote add origin https://github.com/mritula2311/support-ticket-management-system.git
if errorlevel 1 (
    echo Remote might already exist, trying to update...
    git remote set-url origin https://github.com/mritula2311/support-ticket-management-system.git
)
echo Remote repository added
echo.

REM Rename branch to main
echo [7/9] Renaming branch to main...
git branch -M main
echo Branch renamed to main
echo.

REM Push to GitHub
echo [8/9] Pushing code to GitHub...
echo This may prompt for your GitHub credentials
echo.
git push -u origin main

if errorlevel 1 (
    echo.
    echo Error: Failed to push to GitHub
    echo.
    echo Possible solutions:
    echo 1. Check your GitHub credentials
    echo 2. Use Personal Access Token instead of password
    echo 3. Ensure the repository exists and you have permission
    echo.
    pause
    exit /b 1
)

echo.
echo ============================================
echo [9/9] SUCCESS!
echo ============================================
echo.
echo Your code has been successfully uploaded to GitHub!
echo.
echo Repository URL: https://github.com/mritula2311/support-ticket-management-system
echo.
echo Next steps:
echo 1. Visit the GitHub URL to verify your files are there
echo 2. Deploy backend to Render (see README.md - Step 2)
echo 3. Deploy frontend to Vercel (see README.md - Step 3)
echo 4. Update README.md with live deployment URLs
echo.
echo ============================================
echo.

pause
