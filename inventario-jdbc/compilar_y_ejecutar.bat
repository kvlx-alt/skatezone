@echo off
chcp 65001 >nul
rem Compila y ejecuta el modulo de inventario (Windows)
cd /d "%~dp0"
if not exist out mkdir out
dir /s /b src\*.java > fuentes.txt
javac -encoding UTF-8 -d out -cp lib\postgresql-42.7.4.jar @fuentes.txt
del fuentes.txt
java -cp out;lib\postgresql-42.7.4.jar com.skatezone.inventario.Principal
