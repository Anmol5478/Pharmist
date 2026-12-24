# Client – Public Pharmacy Websites

Standalone React + Vite app. **Public only** (no admin login).

## Run

```bash
npm install
npm run dev
```

Opens http://localhost:5173

- Directory: `/`
- Pharmacy site: `/{slug}` e.g. http://localhost:5173/arogya-medical
- Licence / Pharmacist / Stock under each slug

Set `VITE_API_URL` if API is not on the Vite proxy (default proxies `/api` → `localhost:4000`).

Requires **backend** running with migrate + seed.
