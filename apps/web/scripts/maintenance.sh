#!/bin/bash

# ==============================================================================
# RIFAS LA FAVORITA - AUTO MAINTENANCE SCRIPT
# Ejecución diaria a las 00:00 VET
# ==============================================================================

LOG_FILE="/var/log/daily_maintenance.log"
EMAIL_TO="inversioneshck@gmail.com"
EMAIL_FROM="soporte@lafavoritarifas.com"
SMTP_SERVER="relay.mailbaby.net"
SMTP_PORT="587"
SMTP_USER="mb82680"
SMTP_PASS="UeJT8H5T98e8gzJKTHcg"

# Iniciar Log
echo "========================================================" > $LOG_FILE
echo "INICIO MANTENIMIENTO: $(date)" >> $LOG_FILE
echo "========================================================" >> $LOG_FILE

# 1. ACTUALIZAR REPOSITORIOS (12:00 AM aprox)
echo "[1/4] Actualizando lista de paquetes..." >> $LOG_FILE
DEBIAN_FRONTEND=noninteractive apt-get update >> $LOG_FILE 2>&1

# 2. INSTALAR ACTUALIZACIONES (Paularsa 3 minutos si se requiere strict timing, pero en script corre secuencial)
# Nota: En script secuencial es mejor correrlo directo para evitar procesos colgados.
echo "[2/4] Aplicando parches de seguridad y upgrades..." >> $LOG_FILE
DEBIAN_FRONTEND=noninteractive apt-get upgrade -y >> $LOG_FILE 2>&1

# 3. LIMPIEZA PROFUNDA (GARBAGE COLLECTION)
echo "[3/4] Iniciando limpieza de sistema..." >> $LOG_FILE

# Limpiar paquetes debian viejos
apt-get autoremove -y >> $LOG_FILE 2>&1
apt-get autoclean >> $LOG_FILE 2>&1

# Limpiar Logs viejos de Systemd (> 3 días)
journalctl --vacuum-time=3d >> $LOG_FILE 2>&1

# Limpieza Docker (Vital para Easypanel)
# Elimina imágenes sin usar, contenedores parados y caché de build
docker system prune -af --volumes >> $LOG_FILE 2>&1

# Limpiar caché de RAM (PageCache, entries y inodes)
sync; echo 3 > /proc/sys/vm/drop_caches

DISK_USAGE=$(df -h / | grep / | awk '{ print $5 }')
echo "Limpieza completada. Uso de disco actual: $DISK_USAGE" >> $LOG_FILE

# 4. ENVIAR REPORTE POR EMAIL
echo "[4/4] Enviando reporte a $EMAIL_TO..." >> $LOG_FILE

EMAIL_SUBJECT="[SRV-FAVORITA] Reporte Mantenimiento Diario - $(date +%F)"
EMAIL_BODY="Mantenimiento diario completado exitosamente.\n\nFecha: $(date)\nUso Disco: $DISK_USAGE\n\nResumen de operaciones adjunto en log.\n\nAtentamente,\nTu Servidor HCK"

# Usar swaks para envío SMTP autenticado seguro
if command -v swaks &> /dev/null; then
    swaks --to "$EMAIL_TO" \
          --from "$EMAIL_FROM" \
          --server "$SMTP_SERVER" \
          --port "$SMTP_PORT" \
          --auth LOGIN \
          --auth-user "$SMTP_USER" \
          --auth-password "$SMTP_PASS" \
          --header "Subject: $EMAIL_SUBJECT" \
          --body "$EMAIL_BODY" \
          --attach "$LOG_FILE" >> $LOG_FILE 2>&1
else
    echo "Error: 'swaks' no instalado. No se pudo enviar correo." >> $LOG_FILE
fi

echo "FIN MANTENIMIENTO: $(date)" >> $LOG_FILE
echo "========================================================" >> $LOG_FILE
