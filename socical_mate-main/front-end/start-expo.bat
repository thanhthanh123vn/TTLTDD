@echo off
for /f "tokens=2 delims=:" %%f in ('ipconfig ^| findstr /R /C:"IPv4.*"') do (
    set "IP=%%f"
)
set "IP=%IP:~1%"
echo address IP: %IP%
set REACT_NATIVE_PACKAGER_HOSTNAME=%IP%
npx expo start 
