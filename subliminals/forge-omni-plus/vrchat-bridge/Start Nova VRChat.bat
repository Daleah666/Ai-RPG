@echo off
title Nova VRChat link (close this window to turn it off)
cd /d "%~dp0"
where py >nul 2>nul && (py -3 nova_vrchat.py & goto :done)
where python >nul 2>nul && (python nova_vrchat.py & goto :done)
echo Nova's VRChat link needs Python 3 (free, one time).
echo Opening the Microsoft Store page for it now. Install it, then double-click this file again.
start "" "ms-windows-store://pdp/?productid=9NCVDN91XZQP"
pause
:done
