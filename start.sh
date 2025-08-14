#!/bin/bash

echo "========================================"
echo "  Application de Gestion de Taches"
echo "========================================"
echo

echo "Installation des dependances..."
echo

echo "Installation des dependances principales..."
npm install

echo
echo "Installation des dependances backend..."
cd backend
npm install
cd ..

echo
echo "Installation des dependances frontend..."
cd frontend
npm install
cd ..

echo
echo "========================================"
echo "  Demarrage de l'application..."
echo "========================================"
echo
echo "Backend: http://localhost:3001"
echo "Frontend: http://localhost:5173"
echo
echo "Appuyez sur Ctrl+C pour arreter"
echo

npm run dev 