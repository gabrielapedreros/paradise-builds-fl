## Website & Service Platform
A modern, high-performance web application built with TanStack Start, React, and TypeScript, styled with Tailwind CSS, and deployed seamlessly to Cloudflare Workers. Built and configured with Lovable, Vite, and Bun.

## Tech Stack
Framework: TanStack Start (React + TypeScript)

Build Tool: Vite

Runtime & Package Manager: Bun / Node.js

Styling & Components: Tailwind CSS, shadcn/ui (components.json)

Email Service: Resend (/api/contact API route)

Hosting & Deployment: Cloudflare Workers / Pages (wrangler.jsonc)

Analytics & Tagging: Google Tag Manager (GTM)

## ✨ Features
⚡ Lightning Fast: Server-rendered and edge-deployed via Cloudflare Workers.

📬 Contact Form Integration: Direct submission via /api/contact powered by Resend secrets and worker environment bindings.

📅 Interactive Calendar: Custom, responsive calendar component for scheduling or booking.

🏷️ Credential & Trust Badging: Display for certified credentials (e.g., Tesla Certified).

📈 SEO & Meta Analytics: Configured with Open Graph social card previews, custom favicons, and Google Tag Manager.

## 📁 Project Structure
Plaintext
├── .lovable/           # Lovable design & metadata configs
├── public/             # Static assets (favicons, Open Graph images)
├── scripts/            # Deployment and secret management scripts (Resend, Cloudflare)
├── src/                # Application source code
│   ├── components/     # UI components (Calendar, Forms, Layouts)
│   ├── routes/         # TanStack Start route handlers & API endpoints (/api/contact)
│   └── styles/         # Global styles and Tailwind directives
├── .env.example        # Template for required environment variables
├── wrangler.jsonc      # Cloudflare Workers deployment configuration
├── package.json        # Project dependencies & scripts
└── vite.config.ts      # Vite configuration
## 🚀 Getting Started
Prerequisites
Bun (Recommended) or Node.js (v18+)

Wrangler CLI for Cloudflare deployments

1. Installation
Clone the repository and install dependencies:

Bash
git clone <repository-url>
cd <repository-folder>
bun install
2. Environment Variables
Copy the example environment file and fill in your credentials:

Bash
cp .env.example .env
Ensure the following key variables are set in your .env:

Code snippet
### Resend API Key for contact form submissions
RESEND_API_KEY=your_resend_api_key

### Google Tag Manager ID
GTM_ID=GTM-XXXXXXX
3. Local Development
Start the development server:

Bash
bun dev
Open http://localhost:3000 in your browser to view the application.

## 🚢 Deployment
This project is configured for deployment to Cloudflare Workers.
