# Tru Bond Cleaning Sydney

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full multi-page website for Tru Bond Cleaning Sydney bond cleaning company
- Pages: Home, Services (End of Lease Cleaning, Carpet Cleaning, Window Cleaning, Oven Cleaning, Move-In Cleaning), About, Contact, FAQ section on Home
- SEO meta tags, title tags, Open Graph tags on every page
- 3000+ words of semantically optimised, skimmable content in Australian English, active voice, readable by a 10-year-old
- Each service page: 400-word SEO description
- FAQ section on Home page with 10 questions answered (including top 5 bond cleaning companies list with websites and 100-word descriptions)
- Contact form that submits via mailto: from the customer's email to humptydumptybondcleaning@gmail.com (email hidden from UI)
- WhatsApp CTA button linking to 0488841883
- Branded images on every page with alt text for SEO
- Header/footer navigation
- Backend: store contact form submissions

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Generate branding images: hero, services (5), about, contact page headers
2. Generate Motoko backend to store contact enquiries
3. Build React frontend:
   - App.tsx with routing (react-router-dom)
   - SEO component (Helmet/meta tags)
   - Header/Footer
   - HomePage: hero, services overview, why choose us, FAQ (10 Qs), CTA
   - ServicesPage with sub-pages: End of Lease, Carpet, Window, Oven, Move-In (400 words each)
   - AboutPage
   - ContactPage with form (mailto action, WhatsApp button)
   - FAQ on home uses accordion
   - Top 5 companies section with links/descriptions
   - All images branded with alt text
