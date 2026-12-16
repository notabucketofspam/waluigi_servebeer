@ECHO off
REM RD /S /Q ..\html\dist
CALL tsc --build
CALL vite build -l warn
