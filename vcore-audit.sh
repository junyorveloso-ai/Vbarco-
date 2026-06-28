#!/bin/bash
# VCore Full Audit Script - Coleta completa para análise fim a fim
# Rodar como root no servidor VCore

echo "=============================================="
echo "  VCORE FULL AUDIT - $(date)"
echo "  HOST: $(hostname)"
echo "=============================================="

echo ""
echo "######## 1. SISTEMA OPERACIONAL ########"
echo "--- uname ---"
uname -a
echo "--- uptime ---"
uptime
echo "--- os-release ---"
cat /etc/os-release 2>/dev/null || cat /etc/redhat-release 2>/dev/null
echo "--- CPU ---"
lscpu 2>/dev/null || cat /proc/cpuinfo | head -30
echo "--- MEMORIA ---"
free -h
echo "--- DISCO ---"
df -h
echo "--- INODES ---"
df -i
echo "--- TOP PROCESSOS CPU ---"
ps aux --sort=-%cpu | head -20
echo "--- TOP PROCESSOS MEM ---"
ps aux --sort=-%mem | head -20

echo ""
echo "######## 2. REDE ########"
echo "--- INTERFACES ---"
ip addr show 2>/dev/null || ifconfig -a
echo "--- ROTAS ---"
ip route show 2>/dev/null || route -n
echo "--- DNS ---"
cat /etc/resolv.conf
echo "--- PORTAS ABERTAS ---"
ss -tlnp 2>/dev/null || netstat -tlnp
echo "--- PORTAS UDP ---"
ss -ulnp 2>/dev/null || netstat -ulnp
echo "--- CONEXOES ESTABELECIDAS ---"
ss -tnp state established 2>/dev/null | head -50
echo "--- SCTP ASSOCIATIONS ---"
cat /proc/net/sctp/assocs 2>/dev/null || ss -Snp 2>/dev/null
echo "--- SCTP EPS ---"
cat /proc/net/sctp/eps 2>/dev/null

echo ""
echo "######## 3. FIREWALL ########"
echo "--- IPTABLES ---"
iptables -L -n -v 2>/dev/null
echo "--- IPTABLES NAT ---"
iptables -t nat -L -n -v 2>/dev/null
echo "--- NFTABLES ---"
nft list ruleset 2>/dev/null

echo ""
echo "######## 4. SERVICOS VCORE ########"
echo "--- PROCESSOS VCORE ---"
ps aux | grep -iE "mme|sgw|pgw|hss|open5gs|vcore|diameter|freediameter" | grep -v grep
echo "--- SYSTEMD UNITS VCORE ---"
systemctl list-units --type=service 2>/dev/null | grep -iE "mme|sgw|pgw|hss|open5gs|vcore"
echo "--- SYSTEMD STATUS MME ---"
systemctl status *mme* 2>/dev/null || service *mme* status 2>/dev/null
echo "--- SYSTEMD STATUS SGW ---"
systemctl status *sgw* 2>/dev/null || service *sgw* status 2>/dev/null
echo "--- SYSTEMD STATUS PGW ---"
systemctl status *pgw* 2>/dev/null || service *pgw* status 2>/dev/null
echo "--- SYSTEMD STATUS HSS ---"
systemctl status *hss* 2>/dev/null || service *hss* status 2>/dev/null

echo ""
echo "######## 5. CONFIGURACOES VCORE ########"
echo "--- BUSCA CONFIGS ---"
find /etc /opt /usr/local -name "*.yaml" -o -name "*.yml" -o -name "*.conf" 2>/dev/null | grep -iE "mme|sgw|pgw|hss|open5gs|vcore|diameter|freediameter" | head -30
echo "--- CONFIG MME ---"
cat /etc/open5gs/mme.yaml 2>/dev/null || cat /opt/vcore/mme.yaml 2>/dev/null || cat /etc/vcore/mme.yaml 2>/dev/null || find / -maxdepth 4 -name "mme.yaml" -exec cat {} \; 2>/dev/null | head -100
echo "--- CONFIG SGW ---"
cat /etc/open5gs/sgwc.yaml 2>/dev/null || cat /etc/open5gs/sgw.yaml 2>/dev/null || cat /opt/vcore/sgw.yaml 2>/dev/null || find / -maxdepth 4 -name "sgw*.yaml" -exec cat {} \; 2>/dev/null | head -100
echo "--- CONFIG PGW ---"
cat /etc/open5gs/smf.yaml 2>/dev/null || cat /etc/open5gs/pgw.yaml 2>/dev/null || cat /opt/vcore/pgw.yaml 2>/dev/null || find / -maxdepth 4 -name "pgw*.yaml" -exec cat {} \; 2>/dev/null | head -100
echo "--- CONFIG HSS ---"
cat /etc/open5gs/hss.yaml 2>/dev/null || cat /opt/vcore/hss.yaml 2>/dev/null || find / -maxdepth 4 -name "hss*.yaml" -exec cat {} \; 2>/dev/null | head -100

echo ""
echo "######## 6. DIAMETER ########"
echo "--- FREEDIAMETER CONFIGS ---"
find / -maxdepth 4 -name "freeDiameter.conf" -o -name "*.fdx" 2>/dev/null | head -10
find / -maxdepth 4 -name "freeDiameter.conf" -exec cat {} \; 2>/dev/null | head -50
echo "--- DIAMETER PEERS ---"
find / -maxdepth 4 -name "*.conf" -exec grep -l "ConnectPeer" {} \; 2>/dev/null | head -5
find / -maxdepth 4 -name "*.conf" -exec grep "ConnectPeer" {} \; 2>/dev/null

echo ""
echo "######## 7. DATABASE ########"
echo "--- MONGO STATUS ---"
mongosh --eval "db.adminCommand('serverStatus')" 2>/dev/null | head -30 || mongo --eval "db.adminCommand('serverStatus')" 2>/dev/null | head -30
echo "--- MONGO DBS ---"
mongosh --eval "show dbs" 2>/dev/null || mongo --eval "db.adminCommand('listDatabases')" 2>/dev/null
echo "--- SUBSCRIBERS COUNT ---"
mongosh --eval "db = db.getSiblingDB('open5gs'); db.subscribers.count()" 2>/dev/null || mongo open5gs --eval "db.subscribers.count()" 2>/dev/null
echo "--- SAMPLE SUBSCRIBER (sem Ki/OPc) ---"
mongosh --eval "db = db.getSiblingDB('open5gs'); db.subscribers.findOne({}, {security: 0})" 2>/dev/null || mongo open5gs --eval "db.subscribers.findOne({}, {security: 0})" 2>/dev/null

echo ""
echo "######## 8. GTP TUNNELS ########"
echo "--- GTP KERNEL MODULE ---"
lsmod | grep gtp
echo "--- TUN/GTP INTERFACES ---"
ip link show type gtp 2>/dev/null
ip addr show | grep -A2 "ogstun\|gtp\|pgwtun"

echo ""
echo "######## 9. LOGS RECENTES ########"
echo "--- JOURNAL MME (ultimos 50) ---"
journalctl -u '*mme*' --no-pager -n 50 2>/dev/null
echo "--- JOURNAL SGW (ultimos 50) ---"
journalctl -u '*sgw*' --no-pager -n 50 2>/dev/null
echo "--- JOURNAL PGW (ultimos 50) ---"
journalctl -u '*pgw*' --no-pager -n 50 2>/dev/null
echo "--- JOURNAL HSS (ultimos 50) ---"
journalctl -u '*hss*' --no-pager -n 50 2>/dev/null
echo "--- ERROS RECENTES (ultimas 24h) ---"
journalctl --since "24 hours ago" -p err --no-pager 2>/dev/null | tail -50
echo "--- LOG FILES VCORE ---"
find /var/log -name "*.log" 2>/dev/null | grep -iE "mme|sgw|pgw|hss|open5gs|vcore" | head -10
for f in $(find /var/log -name "*.log" 2>/dev/null | grep -iE "mme|sgw|pgw|hss|open5gs|vcore" | head -5); do
  echo "--- TAIL $f ---"
  tail -30 "$f"
done

echo ""
echo "######## 10. SEGURANCA ########"
echo "--- USUARIOS COM SHELL ---"
grep -v "nologin\|false" /etc/passwd
echo "--- ULTIMO LOGIN ---"
last -10 2>/dev/null
echo "--- FALHAS LOGIN ---"
lastb 2>/dev/null | tail -10
echo "--- SSH CONFIG ---"
grep -v "^#\|^$" /etc/ssh/sshd_config 2>/dev/null
echo "--- SUID FILES ---"
find / -perm -4000 -type f 2>/dev/null | head -20
echo "--- CERTIFICADOS ---"
find / -maxdepth 4 -name "*.pem" -o -name "*.crt" -o -name "*.key" 2>/dev/null | grep -iE "vcore|open5gs|diameter|tls" | head -10
for cert in $(find / -maxdepth 4 -name "*.pem" -o -name "*.crt" 2>/dev/null | grep -iE "vcore|open5gs|diameter|tls" | head -5); do
  echo "--- CERT: $cert ---"
  openssl x509 -in "$cert" -noout -subject -issuer -dates 2>/dev/null
done

echo ""
echo "######## 11. PERFORMANCE ########"
echo "--- SYSCTL NETWORK ---"
sysctl net.core.rmem_max net.core.wmem_max net.ipv4.ip_forward net.core.somaxconn net.ipv4.tcp_max_syn_backlog net.sctp.max_instreams net.sctp.max_outstreams 2>/dev/null
echo "--- LIMITES ---"
ulimit -a
echo "--- KERNEL MSGS ---"
dmesg | tail -30

echo ""
echo "######## 12. DOCKER/CONTAINERS ########"
echo "--- DOCKER PS ---"
docker ps -a 2>/dev/null
echo "--- DOCKER COMPOSE ---"
find / -maxdepth 4 -name "docker-compose.yml" -o -name "docker-compose.yaml" 2>/dev/null | head -5
for f in $(find / -maxdepth 4 -name "docker-compose.yml" -o -name "docker-compose.yaml" 2>/dev/null | head -3); do
  echo "--- $f ---"
  cat "$f"
done

echo ""
echo "=============================================="
echo "  AUDIT COMPLETE - $(date)"
echo "=============================================="
