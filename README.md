# UP FSDA Compliant Pharmacy Website + Admin Portal

React + Vite application for Uttar Pradesh retail pharmacies to meet **UP Food Safety & Drug Administration (UPFSDA)** public website requirements (effective from 1 November 2026).

## What this covers

### Public pharmacy website
- Pharmacy / firm name, drug licence number, licence holder, licensed premises address  
- Appointed registered pharmacist: name, registration number, photograph  
- Medicine stock list (updated weekly) with brand, generic name, manufacturer, pack, quantity, MRP  
- For **hospital / in-patient pharmacies**: PTR (Price to Retail) and PTC (Price to Consumer)  
- Last-updated date and place to show website URL / QR at the counter  

### Admin portal
- Login-protected panel to edit pharmacy details, pharmacist profile (with photo upload), and stock  
- Add / edit / delete medicines  
- Mark weekly stock update  
- Change admin password  

## Quick start

```bash
cd up-fsda-pharmacy
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

- **Public site:** `/`  
- **Admin login:** `/admin/login`  
  - Username: `admin`  
  - Password: `admin123`  

## Stack

- React 18  
- Vite 5  
- React Router 6  
- Data stored in `localStorage` (no backend required for demo/single-shop use)  

## Customisation

1. Log in to **Admin** and replace sample pharmacy, pharmacist and stock with your real data.  
2. Upload pharmacist photograph.  
3. If you are a hospital pharmacy, enable **Hospital / In-patient pharmacy** so PTR & PTC columns appear on the public stock page.  
4. Update stock at least weekly and use **Mark Weekly Update** so the public “last updated” date is current.  
5. Print or generate a QR code pointing to your live site URL and display it at the counter.  

## Production

```bash
npm run build
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, GitHub Pages, shared hosting, etc.).

For multi-branch or chain pharmacies, replace the `localStorage` layer with an API and database.

## Disclaimer

This is a compliance-oriented template based on publicly reported UPFSDA directions (licence, pharmacist, premises, weekly stock, and hospital PTR/PTC disclosure). Always verify the latest official circulars from UPFSDA / FSDA UP for your district.
