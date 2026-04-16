# SkySpray Ag - PRD

## Problem Statement
Create a modern, professional marketing website for SkySpray Ag, an agricultural drone services company in Ontario, Canada. Target audience: farmers, agricultural businesses, agronomists. Drone spraying is NOT legal yet — positioned as "Coming Soon."

## Architecture
- **Frontend**: React 19 + Tailwind CSS + Shadcn UI (Accordion, Select, Input, Textarea)
- **Backend**: FastAPI + MongoDB (Motor async driver)
- **Pages**: Home, Services, About, How It Works, Pricing, Contact, FAQ

## User Personas
1. **Ontario Farmer** — Wants efficiency, cost savings, modern crop insights
2. **Agronomist** — Needs accurate NDVI/mapping data for consulting clients
3. **Agricultural Business** — Looking for scalable aerial services

## Core Requirements (Static)
- Clean light theme with agricultural greens
- Text-based logo ("SkySpray Ag")
- Contact form stores submissions to MongoDB
- Drone spraying clearly marked as "Coming Soon / Pending Regulation"
- SEO-optimized meta tags and keywords
- Mobile-responsive design
- FAQ section with accordion

## What's Been Implemented (Dec 2025)
- [x] 7-page marketing website (Home, Services, About, How It Works, Pricing, Contact, FAQ)
- [x] Sticky glassmorphic header with transparent state on hero
- [x] Hero section with full-width drone imagery
- [x] Service cards with Coming Soon badge for spraying
- [x] Contact form with service dropdown (MongoDB storage)
- [x] FAQ accordion (10 questions)
- [x] Pricing page with 3 tiers
- [x] 4-step How It Works timeline
- [x] Dark footer with company info
- [x] SEO meta tags and keywords
- [x] Backend: POST/GET /api/contact endpoints
- [x] All tests passing (100% backend + frontend)

## Prioritized Backlog
- **P0**: None (MVP complete)
- **P1**: Add Resend email integration for contact form notifications
- **P1**: Add Google Analytics / tracking
- **P2**: Blog/news section for SEO content marketing
- **P2**: Testimonials/case studies section
- **P3**: Admin dashboard for viewing contact submissions
- **P3**: Seasonal banner for booking availability

## Next Tasks
1. Integrate Resend for contact form email notifications (user to provide API key)
2. Add Google Analytics tracking code
3. Consider adding a blog section for organic SEO traffic
4. Add customer testimonials when available
