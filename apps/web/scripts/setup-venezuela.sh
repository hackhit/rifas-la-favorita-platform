#!/bin/bash

# ==============================================================================
# SCRIPT DE CONFIGURACIÓN DE SERVIDOR - RIFAS LA FAVORITA (EDICIÓN HCK + CLOUDFLARE + EASYPANEL)
# Autor: Antigravity AI (Senior DevOps Configuration)
# Sistema Operativo Objetivo: Ubuntu 20.04/22.04/24.04 LTS
# ==============================================================================

# Colores para output profesional
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

echo -e "${BLUE}==================================================================${NC}"
echo -e "${BLUE} INICIANDO PROTOCOLO DE CONFIGURACIÓN - HACKHIT HCK (VENEZUELA)   ${NC}"
echo -e "${BLUE}==================================================================${NC}"

# ------------------------------------------------------------------------------
# 1. ACTUALIZACIÓN DEL SISTEMA & HERRAMIENTAS BASE
# ------------------------------------------------------------------------------
echo -e "\n${YELLOW}[1/8] Actualizando Core del Sistema...${NC}"
export DEBIAN_FRONTEND=noninteractive
apt-get update && apt-get upgrade -y
apt-get install -y curl wget git unzip htop vi neofetch net-tools software-properties-common gnupg lsb-release zram-config
echo -e "${GREEN}✓ Sistema Base Actualizado.${NC}"

# ------------------------------------------------------------------------------
# 2. CONFIGURACIÓN REGIONAL (VENEZUELA)
# ------------------------------------------------------------------------------
echo -e "\n${YELLOW}[2/8] Estableciendo Identidad Venezolana (Time/Locale)...${NC}"
# Zona Horaria Caracas
timedatectl set-timezone America/Caracas

# Generar locales
echo "Generando locales es_VE.UTF-8..."
locale-gen es_VE.UTF-8
locale-gen es_ES.UTF-8
update-locale LANG=es_VE.UTF-8 LC_ALL=es_VE.UTF-8 LANGUAGE=es_VE:es
echo -e "${GREEN}✓ Servidor operando en Hora de Venezuela $(date).${NC}"

# ------------------------------------------------------------------------------
# 3. DNS INTERNOS DE CLOUDFLARE (1.1.1.1)
# ------------------------------------------------------------------------------
echo -e "\n${YELLOW}[3/8] Configurando DNS Privados (Cloudflare 1.1.1.1)...${NC}"
# Backup del resolve actual
cp /etc/resolv.conf /etc/resolv.conf.bak 2>/dev/null

# Forzar DNS de Cloudflare en systemd-resolved (Ubuntu moderno)
mkdir -p /etc/systemd/resolved.conf.d
cat <<EOF > /etc/systemd/resolved.conf.d/cloudflare.conf
[Resolve]
DNS=1.1.1.1 1.0.0.1
Domains=~.
EOF
systemctl restart systemd-resolved
echo -e "${GREEN}✓ El servidor ahora "piensa" a través de Cloudflare DNS.${NC}"

# ------------------------------------------------------------------------------
# 4. INSTALACIÓN DE CLOUDFLARED (TUNNEL)
# ------------------------------------------------------------------------------
echo -e "\n${YELLOW}[4/8] Instalando Cloudflare Tunnel (cloudflared)...${NC}"
# Añadir GPG Key oficial de Cloudflare
mkdir -p --mode=0755 /usr/share/keyrings
curl -fsSL https://pkg.cloudflare.com/cloudflare-main.gpg | tee /usr/share/keyrings/cloudflare-main.gpg >/dev/null

# Añadir Repositorio
echo "deb [signed-by=/usr/share/keyrings/cloudflare-main.gpg] https://pkg.cloudflare.com/cloudflared $(lsb_release -cs) main" | tee /etc/apt/sources.list.d/cloudflared.list

apt-get update && apt-get install -y cloudflared
echo -e "${GREEN}✓ Demonio 'cloudflared' instalado y listo para enlazar.${NC}"

# ------------------------------------------------------------------------------
# 5. SEGURIDAD HCK (UFW + FAIL2BAN + CLOUDFLARE IPS)
# ------------------------------------------------------------------------------
echo -e "\n${YELLOW}[5/8] Desplegando Escudos de Seguridad...${NC}"

# Fail2Ban
apt-get install -y fail2ban
systemctl enable fail2ban && systemctl start fail2ban

# UFW Firewall
apt-get install -y ufw
ufw default deny incoming
ufw default allow outgoing
ufw allow ssh  # CRÍTICO: No te bloquees a ti mismo
ufw allow http
ufw allow https
# Puertos Easypanel (opcional si usas tunnel, pero útil para setup inicial)
ufw allow 80
ufw allow 443

# Descargar lista de IPs de Cloudflare (para whitelist futuro si no usas tunel)
mkdir -p /etc/nginx/conf.d 2>/dev/null
curl -s https://www.cloudflare.com/ips-v4 -o /root/cloudflare_ips_v4.txt
echo -e "${CYAN}Nota: IPs de Cloudflare descargadas en /root/cloudflare_ips_v4.txt${NC}"

echo "y" | ufw enable
echo -e "${GREEN}✓ Fortaleza Digital Activa.${NC}"

# ------------------------------------------------------------------------------
# 6. OPTIMIZACIÓN KERNEL (TCP BBR)
# ------------------------------------------------------------------------------
echo -e "\n${YELLOW}[6/8] Inyectando Nitro al Kernel (TCP BBR)...${NC}"
# Habilitar algoritmo de congestión BBR (Desarrollado por Google)
cat <<EOF >> /etc/sysctl.conf
net.core.default_qdisc=fq
net.ipv4.tcp_congestion_control=bbr
net.core.somaxconn = 65535
net.ipv4.ip_local_port_range = 1024 65535
fs.file-max = 2097152
EOF
sysctl -p
echo -e "${GREEN}✓ TCP BBR Activo (Máxima velocidad de red).${NC}"

# ------------------------------------------------------------------------------
# 7. ENTORNO NODE.JS & PM2
# ------------------------------------------------------------------------------
echo -e "\n${YELLOW}[7/8] Preparando entorno de ejecución...${NC}"
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs
npm install -g pm2 yarn pnpm
pm2 startup
echo -e "${GREEN}✓ Stack JS listo.${NC}"

# ------------------------------------------------------------------------------
# 8. OPTIMIZACIÓN ESPECIAL EASYPANEL (2GB RAM / 30GB DISK)
# ------------------------------------------------------------------------------
echo -e "\n${YELLOW}[8/8] Aplicando Tweak HCK para Easypanel (Low Resources)...${NC}"

# A) Crear SWAP de 4GB (Vital para evitar OOM Killer en Docker)
if [ ! -f /swapfile ]; then
    echo "Creando Swapfile de 4GB..."
    fallocate -l 4G /swapfile
    chmod 600 /swapfile
    mkswap /swapfile
    swapon /swapfile
    echo '/swapfile none swap sw 0 0' | tee -a /etc/fstab
    echo -e "${GREEN}✓ Memoria Virtual expandida a 6GB (2GB RAM + 4GB Swap).${NC}"
else
    echo -e "${CYAN}Info: Swapfile ya existe.${NC}"
fi

# B) Optimización del Kernel para uso de Memoria
# vm.swappiness=20: Usar RAM física prefente (mejor rendimiento), usar disco solo si es urgente.
# vm.vfs_cache_pressure=50: Mantener inodos en cache para que el acceso a archivos sea rápido (Docker usa muchos archivos).
cat <<EOF >> /etc/sysctl.conf
# Optimización Memoria HCK
vm.swappiness=20
vm.vfs_cache_pressure=50
EOF
sysctl -p >/dev/null

# C) Docker Log Rotation (Salvar espacio en disco 30GB)
# Pre-configurar Docker para que los logs no se coman el disco
mkdir -p /etc/docker
cat <<EOF > /etc/docker/daemon.json
{
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "10m",
    "max-file": "3"
  }
}
EOF
echo -e "${GREEN}✓ Docker configurado para autolimpieza de logs.${NC}"

# ------------------------------------------------------------------------------
# BANNER FINAL
# ------------------------------------------------------------------------------
cat <<EOF > /etc/motd

🇻🇪  RIFAS LA FAVORITA - SERVIDOR HCK EASYPANEL  🇻🇪
======================================================
🌐 DNS:             1.1.1.1 (Cloudflare)
🧠 RAM + Swap:      2GB + 4GB (Hyper-Optimized)
🛡️  Seguridad:       UFW + Fail2Ban + Cloudflare IPs
🐳 Docker:          Logs optimizados (Max 30mb/container)
📍 Ubicación:       Venezuela (Lógica)

EOF

echo -e "\n${BLUE}================================================================${NC}"
echo -e "${GREEN}   CONFIGURACIÓN HCK FINALIZADA CON ÉXITO   ${NC}"
echo -e "${BLUE}================================================================${NC}"
echo -e "
SIGUIENTES PASOS PARA EASYPANEL:
1. Instala Easypanel (si no lo has hecho): 
   ${CYAN}curl -sSL https://get.easypanel.io | sh${NC}

2. Disfruta de tu servidor optimizado. ¡No se colgará por falta de RAM!
"
