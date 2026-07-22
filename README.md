# Global Machinery Engineering Solution Website

A responsive React + Express corporate website for industrial machinery sales and service.

## Included
- Premium landing page using the supplied company branding
- Product catalog cards
- Inquiry / quotation form
- Book-a-meeting form
- Call, WhatsApp and email CTAs
- Services, company profile and contact sections
- Three dummy YouTube video embeds
- Small Express backend with API endpoints and JSON persistence
- Responsive desktop, tablet and mobile layouts

## Run locally
```bash
npm run install:all
npm run dev
```
Frontend: http://localhost:5173  
Backend: http://localhost:5000

## Production build
```bash
npm run build
npm start
```

## Replace demo content
- Phone/email/location: `client/src/main.jsx`
- Product data: `products` array in `client/src/main.jsx`
- Videos: replace YouTube IDs in the `videos` array
- Logo/poster: `client/src/assets/`

## Backend storage
Form submissions are stored in:
- `server/data/inquiries.json`
- `server/data/meetings.json`

For production, replace JSON storage with MySQL/PostgreSQL and add authentication for an admin dashboard.
