Write-Host "Installation de Velours..." -ForegroundColor Magenta
Copy-Item backend/.env.example backend/.env -ErrorAction SilentlyContinue
Copy-Item frontend/.env.example frontend/.env -ErrorAction SilentlyContinue
Push-Location backend
npm install
Pop-Location
Push-Location frontend
npm install
Pop-Location
Write-Host "Termine. Configure backend/.env puis lance npm run dev dans backend et frontend." -ForegroundColor Green
