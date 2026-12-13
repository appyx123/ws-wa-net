# ws-wa-net (Dedicated STB Node)

Repo khusus **WhatsApp Gateway** yang dijalankan 24/7 di **`stb` (ARM64, always-on)** menggunakan Express + `whatsapp-web.js` + Chromium sistem.  
Aplikasi web **NetManager** berjalan terpisah di **Fly.io** (atau `appyx`) dan menghubungi gateway ini secara terenkripsi melalui **Tailscale WireGuard** (`http://<ip-tailscale-stb>:3000`).

## Konfigurasi

Salin `.env.example` menjadi `.env` lalu samakan `WA_TOKEN` dengan `WA_TOKEN` di Fly.io / NetManager:

```bash
cp .env.example .env
```

Variabel utama:
- `NODE_ENV` — set `production` (mewajibkan `WA_TOKEN` terisi saat startup)
- `HOST` — gunakan IP Tailscale `stb` (mis. `100.68.249.96`) agar hanya peer Tailscale (Fly.io) yang dapat mengakses, atau `0.0.0.0` untuk LAN + Tailscale
- `PORT` — default `3000`
- `WA_TOKEN` — Bearer token proteksi `POST /send-message`
- `PUPPETEER_EXECUTABLE_PATH` — path Chromium sistem ARM64 (`/usr/bin/chromium`)

## Endpoint

- `GET /status` — cek kesiapan sesi WhatsApp (`ready` / `not_ready`)
- `POST /send-message` — header `Authorization: Bearer <WA_TOKEN>`, body `{"number":"0812...","message":"..."}`

## Deploy Systemd di STB (`/mnt/private/apps/ws-wa-net`)

```bash
PUPPETEER_SKIP_DOWNLOAD=true npm ci --omit=dev
sudo cp deploy/ws-wa-net.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now ws-wa-net

# Scan QR pertama kali
sudo systemctl restart ws-wa-net && sudo journalctl -u ws-wa-net -f -n 50
```

## Opsional: Jadikan STB Tailscale Subnet Router untuk MikroTik Fisik
Jika NetManager berjalan di **Fly.io** dan router MikroTik fisik berada di LAN rumah (`192.168.1.0/24`):
```bash
sudo tailscale set --advertise-routes=192.168.1.0/24
```
Lalu approve subnet route tersebut di Tailscale Admin Console agar Fly.io dapat menjangkau IP LAN MikroTik secara aman tanpa port-forwarding.
