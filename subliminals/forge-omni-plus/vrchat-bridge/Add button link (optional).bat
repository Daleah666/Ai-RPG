@echo off
rem Optional: lets the studio's "Turn on" link start Nova's VRChat link with one click.
rem It only adds a link name (novavrc://) for your Windows user. Nothing runs at startup. Undo with "Remove button link.bat".
set "BAT=%~dp0Start Nova VRChat.bat"
reg add "HKCU\Software\Classes\novavrc" /ve /d "URL:Nova VRChat link" /f >nul
reg add "HKCU\Software\Classes\novavrc" /v "URL Protocol" /d "" /f >nul
reg add "HKCU\Software\Classes\novavrc\shell\open\command" /ve /d "\"%BAT%\"" /f >nul
echo Done. The Turn on link in the studio's camera tab now starts Nova's VRChat link.
pause
