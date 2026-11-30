# ws-wa-net

WhatsApp Gateway untuk **NetManager** berbasis Express + `whatsapp-web.js`.

## Konfigurasi

Salin `.env.example` menjadi `.env` lalu isi `WA_TOKEN` (harus sama dengan `WA_TOKEN` di `.env` NetManager):

```bash
cp .env.example .env
```

Variabel utama:
- `NODE_ENV` — set `production` di server (mewajibkan `WA_TOKEN` terisi)
- `HOST` / `PORT` — default `0.0.0.0:3000`
- `WA_TOKEN` — Bearer token untuk `POST /send-message`
- `PUPPETEER_EXECUTABLE_PATH` — path Chromium sistem (mis. `/usr/bin/chromium`)

## Endpoint

- `GET /status` — cek kesiapan sesi WhatsApp (`ready` / `not_ready`)
- `POST /send-message` — header `Authorization: Bearer <WA_TOKEN>`, body `{"number":"0812...","message":"..."}`

## Deploy Systemd (STB)

```bash
PUPPETEER_SKIP_DOWNLOAD=true npm ci --omit=dev
sudo cp deploy/ws-wa-net.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now ws-wa-net
journalctl -u ws-wa-net -f   # scan QR pertama kali
```
