#!/bin/bash

# ==============================================================================
# Script de Configuración de Servidor Ubuntu - Perfil Venezuela / Cloudflare
# Optimizado para: 2GB RAM | 30GB SSD
# Autor: Antigravity AI
# ==============================================================================

# Detener el script si hay errores
set -e

echo ">>> Iniciando configuración del servidor - Perfil Venezuela..."

# 1. Configuración Regional y Horaria (Venezuela)
echo ">>> Configurando Zona Horaria y Locale..."
timedatectl set-timezone America/Caracas

# Instalar paquetes de idioma si no existen
apt-get update
apt-get install -y locales

# Generar locale para Venezuela/Español
locale-gen es_VE.UTF-8
update-locale LANG=es_VE.UTF-8 LC_ALL=es_VE.UTF-8

# Verificar hora
echo ">>> Hora actual del sistema:"
date

# 2. Configuración de DNS Cloudflare (1.1.1.1) y Optimización de Red
echo ">>> Configurando DNS de Cloudflare y optimizaciones de red..."

# Configurar systemd-resolved para usar Cloudflare
mkdir -p /etc/systemd/resolved.conf.d/
cat > /etc/systemd/resolved.conf.d/cloudflare.conf <<EOF
[Resolve]
DNS=1.1.1.1 1.0.0.1 2606:4700:4700::1111 2606:4700:4700::1001
FallbackDNS=8.8.8.8
Domains=~.
EOF

systemctl restart systemd-resolved

# Habilitar algoritmo BBR para mejorar latencia y velocidad (Crucial para Venezuela)
echo "net.core.default_qdisc=fq" >> /etc/sysctl.conf
echo "net.ipv4.tcp_congestion_control=bbr" >> /etc/sysctl.conf

# 3. Optimización para 2GB de RAM (Swap y Gestión de Memoria)
echo ">>> Optimizando memoria para servidor de 2GB RAM..."

# Crear archivo de intercambio (Swap) de 4GB para dar respiro a la RAM
# Si ya existe, saltamos este paso
if [ ! -f /swapfile ]; then
    fallocate -l 4G /swapfile
    chmod 600 /swapfile
    mkswap /swapfile
    swapon /swapfile
    echo '/swapfile none swap sw 0 0' | tee -a /etc/fstab
    echo ">>> Swap de 4GB creada exitosamente."
else
    echo ">>> Swap ya existe, omitiendo creación."
fi

# Ajustar swappiness para usar RAM preferiblemente antes que disco
# vfs_cache_pressure ajustado para no cachear inodos excesivamente
cat >> /etc/sysctl.conf <<EOF
vm.swappiness=10
vm.vfs_cache_pressure=50
EOF

# Aplicar cambios de sysctl
sysctl -p

# 4. Instalación y Configuración de Docker
echo ">>> Instalando Docker y Docker Compose..."

# Instalar dependencias previas
apt-get install -y ca-certificates curl gnupg lsb-release

# Añadir llave GPG oficial de Docker
mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg

# Añadir repositorio estable
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(lsb_release -cs) stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null

# Instalar Docker Engine
apt-get update
apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# Habilitar Docker para iniciar en el arranque
systemctl enable docker
systemctl start docker

echo ">>> Docker instalado. Versión:"
docker --version

# Configuración de Log Rotation para Docker (Vital para discos de 30GB)
# Evita que los logs de contenedores llenen el disco
mkdir -p /etc/docker
cat > /etc/docker/daemon.json <<EOF
{
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "10m",
    "max-file": "3"
  },
  "dns": ["1.1.1.1", "1.0.0.1"]
}
EOF

systemctl restart docker

# 5. Instalación de Cloudflare Tunnel (cloudflared) - "Servicios Avanzados"
echo ">>> Preparando entorno Cloudflare (cloudflared)..."

# Añadir repositorio de Cloudflare
mkdir -p --mode=0755 /usr/share/keyrings
curl -fsSL https://pkg.cloudflare.com/cloudflare-main.gpg | tee /usr/share/keyrings/cloudflare-main.gpg >/dev/null

echo "deb [signed-by=/usr/share/keyrings/cloudflare-main.gpg] https://pkg.cloudflare.com/cloudflared $(lsb_release -cs) main" | tee /etc/apt/sources.list.d/cloudflared.list

apt-get update && apt-get install -y cloudflared

echo ">>> cloudflared instalado. Listo para vincular con: cloudflared tunnel login"

# 6. Actualización Final y Limpieza
echo ">>> Actualizando sistema completo..."
apt-get upgrade -y
apt-get autoremove -y
apt-get clean

echo "============================================================"
echo " CONFIGURACIÓN COMPLETADA "
echo "============================================================"
echo "Resumen:"
echo " - Zona Horaria: America/Caracas"
echo " - DNS: Cloudflare (1.1.1.1)"
echo " - Optimización TCP: BBR Activado"
echo " - Swap: 4GB Configurado (Optimizado para 2GB RAM física)"
echo " - Docker: Instalado, optimizado y auto-inicio habilitado"
echo " - Cloudflare Tunnel: Binario instalado"
echo ""
echo "POR FAVOR REINICIE EL SERVIDOR PARA APLICAR TODOS LOS CAMBIOS DE KERNEL"
echo "Comando: reboot"
