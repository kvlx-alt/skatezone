#!/bin/bash
# Compila y ejecuta el módulo de inventario (Linux / macOS / WSL)
cd "$(dirname "$0")"
javac -encoding UTF-8 -d out -cp lib/postgresql-42.7.4.jar $(find src -name "*.java") && \
java -cp out:lib/postgresql-42.7.4.jar com.skatezone.inventario.Principal
