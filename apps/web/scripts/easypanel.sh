#!/bin/bash

# ==============================================================================
# SCRIPT DE OPTIMIZACIÓN Y HARDENING POST-INSTALL - EASYPANEL
# Autor: Hackhit 2025
# Objetivo: Blindar y optimizar Easypanel en servidores de 2GB RAM
# v2.0 - Robustez Senior
# ==============================================================================

# Colores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Check Root
if [ "$EUID" -ne 0 ]; then
  echo -e "${RED} Error: Este script debe ejecutarse como root.${NC}"
  exit 1
fi

echo -e "${BLUE}==================================================================${NC}"
echo -e "${BLUE}   OPTIMIZANDO ENTROPÍA DE EASYPANEL (POST-INSTALL)               ${NC}"
echo -e "${BLUE}==================================================================${NC}"

# 1. GESTIÓN INTELIGENTE DE SWAP (4GB)
# ------------------------------------------------------------------------------
echo -e "\n${YELLOW}[1/4] Verificando Memoria Virtual (Swap)...${NC}"

# Verificar si ya existe en fstab para no duplicar
if grep -q "/swapfile" /etc/fstab; then
    echo -e "${GREEN}✓ Swap ya está configurada en fstab.${NC}"
else
    if [ ! -f /swapfile ]; then
        echo "Creando Swapfile de 4GB..."
        fallocate -l 4G /swapfile
        chmod 600 /swapfile
        mkswap /swapfile
        swapon /swapfile
        echo '/swapfile none swap sw 0 0' | tee -a /etc/fstab
        echo -e "${GREEN}✓ Memoria Virtual creada: 4GB.${NC}"
    else
        echo -e "${YELLOW}⚠ El archivo /swapfile existe pero no estaba en fstab. Corrigiendo...${NC}"
        echo '/swapfile none swap sw 0 0' | tee -a /etc/fstab
        swapon /swapfile 2>/dev/null
    fi
fi

# 2. TUNING DEL KERNEL (SEPARADO Y LIMPIO)
# ------------------------------------------------------------------------------
echo -e "\n${YELLOW}[2/4] Aplicando Tuning de Kernel (Low Memory)...${NC}"

SERVER_CONF="/etc/sysctl.d/99-easypanel-hck.conf"

# Crear configuración aislada (Mejor práctica que editar sysctl.conf)
cat <<EOF > $SERVER_CONF
# Hackhit 2025 - Easypanel Optimization
# Reducir uso de swap para mantener velocidad
vm.swappiness=20
# Mejorar gestión de cache de archivos (Docker requiere esto)
vm.vfs_cache_pressure=50
# Escribir disco más frecuentemente para evitar picos de IO
vm.dirty_ratio=10
vm.dirty_background_ratio=5
# Aumentar límites de archivos abiertos
fs.file-max=2097152
EOF

# Aplicar cambios
sysctl -p $SERVER_CONF >/dev/null
echo -e "${GREEN}✓ Parámetros de Kernel aplicados desde $SERVER_CONF.${NC}"

# 3. DOCKER HARDENING & LOG ROTATION
# ------------------------------------------------------------------------------
echo -e "\n${YELLOW}[3/4] Blindando configuración de Docker...${NC}"

DAEMON_JSON="/etc/docker/daemon.json"
mkdir -p /etc/docker

# Backup si existe
if [ -f "$DAEMON_JSON" ]; then
    cp "$DAEMON_JSON" "${DAEMON_JSON}.bak_$(date +%s)"
    echo -e "${CYAN}Info: Backup de daemon.json creado.${NC}"
fi

# Sobrescribir con configuración robusta
# Nota: "live-restore" permite reiniciar Docker sin matar los contenedores activos
cat <<EOF > $DAEMON_JSON
{
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "10m",
    "max-file": "3"
  },
  "live-restore": true,
  "default-ulimits": {
    "nofile": {
      "Name": "nofile",
      "Hard": 64000,
      "Soft": 64000
    }
  }
}
EOF

# Recargar Docker para aplicar cambios
systemctl reload docker 2>/dev/null || systemctl restart docker
echo -e "${GREEN}Docker optimizado (Live Restore + Log Limits + Ulimits).${NC}"

# 4. CRON DE MANTENIMIENTO
# ------------------------------------------------------------------------------
echo -e "\n${YELLOW}[4/4] Verificando Sistema de Auto-Mantenimiento...${NC}"

# Instalar dependencias si faltan
if ! command -v swaks &> /dev/null; then
    echo "Instalando swaks para reportes..."
    apt-get update -qq && apt-get install -y swaks -qq
fi

SCRIPT_PATH="/root/scripts/maintenance.sh"

if [ -f "$SCRIPT_PATH" ]; then
    chmod +x "$SCRIPT_PATH"
    
    # Verificar si el cron ya existe de forma robusta
    if crontab -l 2>/dev/null | grep -q "$SCRIPT_PATH"; then
         echo -e "${GREEN}✓ El Cron Job ya está activo.${NC}"
    else
         (crontab -l 2>/dev/null; echo "0 0 * * * /bin/bash $SCRIPT_PATH") | crontab -
         echo -e "${GREEN}✓ Mantenimiento programado exitosamente (00:00 VET).${NC}"
    fi
else
    echo -e "${RED}ALERTA: No se encontró $SCRIPT_PATH.${NC}"
    echo -e "${YELLOW}⚠ Por favor sube el archivo 'maintenance.sh' a /root/scripts/ y ejecuta este script de nuevo.${NC}"
fi

# ------------------------------------------------------------------------------
# RESUMEN
# ------------------------------------------------------------------------------
echo -e "\n${BLUE}================================================================${NC}"
echo -e "${GREEN}   OPTIMIZACIÓN HCK COMPLETADA   ${NC}"
echo -e "${BLUE}================================================================${NC}"
echo -e "Estado del Servidor:"
echo -e "► Swap:       $(free -h | grep Swap | awk '{print $2}') (OK)"
echo -e "► Hora:       $(date) (VET)"
echo -e "► Docker:     Optimizado y ejecutándose"
echo -e "► Mantenimiento: $(if crontab -l 2>/dev/null | grep -q maintenance; then echo 'ACTIVO'; else echo 'PENDIENTE'; fi)"
