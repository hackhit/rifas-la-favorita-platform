
Write-Host "🚧 Iniciando migración a Monorepo..." -ForegroundColor Cyan

# Definir rutas
$SourceWeb = "..\la-favorita"
$SourceApi = "..\backend"
$DestWeb = ".\apps\web"
$DestApi = ".\apps\api"

# Verificar si las carpetas existen y moverlas
if (Test-Path $SourceWeb) {
    Write-Host "Moviendo Frontend (la-favorita) a apps/web..."
    Move-Item -Path $SourceWeb -Destination $DestWeb
} else {
    Write-Host "⚠️ No se encontró la carpeta 'la-favorita' o ya fue movida." -ForegroundColor Yellow
}

if (Test-Path $SourceApi) {
    Write-Host "Moviendo Backend (backend) a apps/api..."
    Move-Item -Path $SourceApi -Destination $DestApi
} else {
    Write-Host "⚠️ No se encontró la carpeta 'backend' o ya fue movida." -ForegroundColor Yellow
}

Write-Host "✅ Migración completada." -ForegroundColor Green
Write-Host "📁 Tu nueva estructura está en: c:\desarrollo\rifas-la-favorita"
Write-Host "👉 Siguientes pasos:"
Write-Host "   1. cd c:\desarrollo\rifas-la-favorita"
Write-Host "   2. npm install (en la raíz)"
Write-Host "   3. git init (si vas a crear un repo limpio)"
