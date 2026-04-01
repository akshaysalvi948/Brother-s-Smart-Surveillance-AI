# Brother's Smart Surveillance AI
### UDYAM-MH-18-0532295 | PAN: ABGFB6386D | Mumbai, Maharashtra

A full-stack React web application for AI-powered CCTV security management.
Works on **Web Browser**, **iOS** (via PWA or React Native), and **Android**.

---

## 🚀 Quick Start (Web Browser)

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
# Opens at http://localhost:3000

# 3. Build for production
npm run build
```

---

## 🌐 Deploy to Web (FREE — Vercel)

1. Push this folder to GitHub
2. Go to https://vercel.com → "New Project" → Import your GitHub repo
3. Click Deploy → Done! You get a free URL like `bssa.vercel.app`
4. Add your custom domain (e.g. `brotherssurveillance.in`) in Vercel settings

---

## 📱 Deploy to iOS & Android (React Native)

This app uses standard React. To convert to mobile:

### Option A — PWA (Easiest, works NOW)
Add to index.html:
```html
<link rel="manifest" href="/manifest.json" />
```
Create manifest.json:
```json
{
  "name": "Brother's SSA",
  "short_name": "BSSA",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#07090C",
  "theme_color": "#00E5A0",
  "icons": [{ "src": "/icon.png", "sizes": "192x192", "type": "image/png" }]
}
```
Users can then "Add to Home Screen" on iOS/Android — works like a native app.

### Option B — React Native (Full native app)
```bash
npx create-expo-app bssa-native
# Copy component logic from App.jsx
# Replace HTML/CSS with React Native components
# Submit to Play Store & App Store
```

---

## 🔧 Backend Integration

### Database — Supabase (Free)
1. Create account at https://supabase.com
2. Create tables: customers, cameras, alerts, subscriptions
3. Add your Supabase URL + anon key to .env:
```
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_key
```

### Payments — Razorpay Subscriptions
1. Register at https://razorpay.com (needs GST + bank account)
2. Create subscription plans in Razorpay dashboard
3. Integrate Razorpay checkout in signup flow:
```javascript
const rzp = new Razorpay({
  key: 'rzp_live_xxxx',
  subscription_id: 'sub_xxxx',
  name: "Brother's Smart Surveillance AI",
  description: "2 months free, then ₹999/mo",
  prefill: { name, email, contact: phone }
});
rzp.open();
```

### WhatsApp Alerts — Meta Business API
1. Register at https://business.facebook.com
2. Create WhatsApp Business API app
3. Send alerts via:
```javascript
await fetch('https://graph.facebook.com/v17.0/YOUR_PHONE_ID/messages', {
  method: 'POST',
  headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}` },
  body: JSON.stringify({
    messaging_product: 'whatsapp',
    to: customerPhone,
    type: 'text',
    text: { body: `ALERT: Intrusion detected at CAM-01 — ${new Date().toLocaleString('en-IN')}` }
  })
});
```

### AI Camera Stream — RTSP Integration
For live camera feeds, add backend:
```bash
pip install opencv-python ultralytics flask
```
```python
from ultralytics import YOLO
model = YOLO('yolov8n.pt')
# Connect to RTSP stream from IP camera
cap = cv2.VideoCapture('rtsp://camera_ip:554/stream')
```

---

## 📋 App Screens

| Screen | Path | Description |
|--------|------|-------------|
| Landing page | / | Public website with pricing & signup |
| Customer signup | /signup | 2-month free trial registration |
| Admin dashboard | /dashboard | Live camera grid, metrics, alerts |
| Camera management | /cameras | All camera feeds, status, settings |
| Alert center | /alerts | Filter & manage security alerts |
| AI detection | /detection | Model accuracy, detection counts |
| Customer CRM | /customers | Manage subscribers, trial status |
| Plans & pricing | /plans | Subscription tiers with features |
| Settings | /settings | Company info, notifications, AI config |

---

## 💰 Subscription Model

| Plan | Price (after 2-month trial) | Cameras |
|------|-----------------------------|---------|
| Home | ₹999/month | Up to 4 |
| Business | ₹2,499/month | Up to 16 |
| Enterprise | ₹5,999/month | Unlimited |

Auto-charge via Razorpay mandate on Day 61. Zero manual intervention.

---

## 🏢 Company Details

- **Name:** Brother's Smart Surveillance AI
- **UDYAM:** UDYAM-MH-18-0532295
- **PAN:** ABGFB6386D
- **Address:** 202, BLDG NO 3-D, MHADA Colony, Malad East, Mumbai 400097
- **Email:** brothers.smartsurveillance.ai@gmail.com
- **Phone:** 7208974398

---

## 📞 Next Steps

1. ✅ Open current bank account (SBI/HDFC) using PAN + UDYAM
2. ✅ Register for GST at gst.gov.in
3. ✅ Create Razorpay account for subscription billing
4. ✅ Deploy this app on Vercel (free)
5. ✅ Register on GeM portal for govt. contracts
6. ✅ List on JustDial, Sulekha, Google My Business
7. ✅ Set up Google Business Profile for "CCTV Installation Mumbai"
