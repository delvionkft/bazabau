# Báza-Bau Kft. Landing Page - PRD

## Original Problem Statement
Premium, high-conversion landing page for "Báza-Bau Kft." general contractor company. Blue/teal theme matching the BB logo, professional construction focus, generating quote requests via 6-step questionnaire.

## User Personas
- Potential customers looking for renovation, construction, roofing services
- Hungarian-speaking audience

## Core Requirements
- Sections: Hero, Problem+Solution, Services, "Why Us?" (USP), References, Process, CTA
- Green/white eco-friendly color scheme
- Premium quality feel with smart interactive features
- Mobile responsive
- Quote request form with backend storage

## Tech Stack
- Frontend: React, Tailwind CSS, Framer Motion, Phosphor Icons, Shadcn UI
- Backend: FastAPI, MongoDB (Motor), Pydantic
- Images: Unsplash (placeholder)

## Architecture
```
/app
├── backend/
│   ├── server.py (FastAPI - POST /api/quote-request)
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── public/index.html (title: Báza-Bau Kft., custom favicon)
│   ├── src/
│   │   ├── App.js (All components)
│   │   ├── App.css
│   │   └── index.css (Tailwind + custom styles)
│   └── .env
└── memory/PRD.md
```

## What's Been Implemented
- [x] Full responsive landing page with all sections
- [x] Green/white eco-friendly theme
- [x] Framer Motion animations (scroll reveals, interactive components)
- [x] Smart features (floating callback, live counters, tabbed services, expandable USP cards)
- [x] FastAPI backend for quote submissions
- [x] Mobile optimization
- [x] Footer hover animation strip
- [x] Document title "Báza-Bau Kft." and custom favicon (Feb 2026)
- [x] Header nav link hover animations with underline + scale (Feb 2026)
- [x] 6-step questionnaire (igényfelmérő) replacing old form (Feb 2026)
  - Step 1: Service selection (multi-select + custom)
  - Step 2: Area size
  - Step 3: Property type
  - Step 4: Timeline/urgency
  - Step 5: Location + description
  - Step 6: Contact details (name, phone, email)
  - Animated transitions, progress bar, validation per step
- [x] Color scheme change: green/eco → blue/teal professional theme (Feb 2026)
  - New BB logo integrated (header + footer + favicon)
  - All CSS & Tailwind colors changed: green→cyan, emerald→sky
  - Eco/environmental references removed from all text and badges
  - Service labels updated: "Energiahatékony" → "Szigetelés & Energetika"

## Recent Updates (Feb 2026)
- [x] USP section rewritten with 6 B2B-focused reasons for business owners (Kötbéres Határidő, Üzemmenet Melletti Kivitelezés, Fix Áras Szerződés, Komplex Engedélyeztetés, Dedikált Projektmenedzser, Heti Fotós Riport)
- [x] Reference images replaced with matching photos (industrial hall, modern office, warehouse with workers, commercial building)

## Backlog
- P1: Replace placeholder text with real contact details (phone, email)
- P1: Upload and integrate real reference pictures (user's own project photos)
- P2: WhatsApp chat button integration (pending user confirmation)
- P2: Refactor App.js (~2000 lines) into separate component files
