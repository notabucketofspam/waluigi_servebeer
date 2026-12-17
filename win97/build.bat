@ECHO off
CALL tsc
CALL vite build -l warn
ROBOCOPY /MIR /NJS /NJH /NDL /NC /NS /NP dist\ ..\html\windows\
REM timeout /t 10
