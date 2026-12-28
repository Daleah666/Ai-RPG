@echo off
reg delete "HKCU\Software\Classes\novavrc" /f >nul 2>nul
echo Removed. The Turn on link no longer starts anything.
pause
