# Configuracao VPN WireGuard - Vbarco

## Informacoes do Servidor

| Parametro | Valor |
|-----------|-------|
| Servidor VPN | 45.190.20.14:51820 (UDP) |
| Rede VPN | 10.66.66.0/24 |
| IP do Servidor | 10.66.66.1 |
| IP do Cliente | 10.66.66.2 |

## Configuracao do Servidor

### 1. Instalar WireGuard

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install wireguard

# CentOS/RHEL
sudo yum install epel-release elrepo-release
sudo yum install kmod-wireguard wireguard-tools
```

### 2. Gerar Chaves do Servidor

```bash
cd /etc/wireguard
umask 077
wg genkey | tee server_privatekey | wg pubkey > server_publickey
```

### 3. Configurar o Servidor

Copie o arquivo `wg0.conf` para `/etc/wireguard/wg0.conf` e substitua:
- `SERVER_PRIVATE_KEY_HERE` pela chave privada gerada
- `CLIENT_PUBLIC_KEY_HERE` pela chave publica do cliente

### 4. Habilitar Encaminhamento IP

```bash
echo "net.ipv4.ip_forward = 1" | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

### 5. Iniciar o Servidor

```bash
sudo systemctl enable wg-quick@wg0
sudo systemctl start wg-quick@wg0
```

### 6. Verificar Status

```bash
sudo wg show
```

## Configuracao do Cliente

### 1. Instalar WireGuard

**Linux:**
```bash
sudo apt install wireguard
```

**macOS:**
```bash
brew install wireguard-tools
```

**Windows/iOS/Android:**
Baixe o app WireGuard na loja de aplicativos

### 2. Gerar Chaves do Cliente

```bash
wg genkey | tee client_privatekey | wg pubkey > client_publickey
```

### 3. Configurar o Cliente

Copie o arquivo `client.conf` e substitua:
- `CLIENT_PRIVATE_KEY_HERE` pela chave privada do cliente
- `SERVER_PUBLIC_KEY_HERE` pela chave publica do servidor

### 4. Conectar

**Linux:**
```bash
sudo wg-quick up client
```

**Apps Mobile:**
Importe o arquivo `client.conf` ou escaneie o QR Code

### 5. Gerar QR Code (para mobile)

```bash
qrencode -t ansiutf8 < client.conf
```

## Comandos Uteis

```bash
# Ver status da conexao
sudo wg show

# Desconectar
sudo wg-quick down wg0

# Verificar logs
sudo journalctl -u wg-quick@wg0

# Testar conectividade
ping 10.66.66.1
```

## Firewall (UFW)

```bash
sudo ufw allow 51820/udp
sudo ufw enable
```

## Solucao de Problemas

1. **Conexao recusada:** Verifique se a porta 51820/UDP esta aberta
2. **Sem internet:** Verifique as regras de iptables e ip_forward
3. **Timeout:** Confirme que as chaves publicas estao corretas
4. **DNS nao funciona:** Adicione DNS manualmente no cliente

## Seguranca

- Mantenha as chaves privadas seguras
- Nunca compartilhe chaves privadas
- Use rotacao de chaves periodicamente
- Monitore logs de conexao
