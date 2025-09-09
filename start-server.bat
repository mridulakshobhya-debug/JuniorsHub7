@echo off
echo Starting Kidpreneur Website Server...
echo.
echo This will install dependencies and start the server.
echo The homepage will be available at: http://localhost:3000
echo.
echo Press any key to continue...
pause >nul

echo Installing dependencies...
npm install

echo.
echo Starting server...
echo Homepage: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.
npm start
