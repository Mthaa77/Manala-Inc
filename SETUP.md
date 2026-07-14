# Setup & Installation Guide

This guide walks you through setting up the Manala & Co website locally for development.

## Prerequisites

Before you begin, ensure you have:
- **Node.js 18+** (or Bun 1.0+)
- **Git** installed and configured
- A code editor (VS Code recommended)
- Basic terminal/command line knowledge

## Local Development Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Gee7pips/manala-website.git
cd manala-website
```

### 2. Install Dependencies

We use **Bun** as the runtime and package manager (faster than npm/yarn):

```bash
# Install all dependencies
bun install
```

If you don't have Bun installed, install it first:
```bash
curl https://bun.sh/install | bash
```

Or if you prefer npm:
```bash
npm install
```

### 3. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your settings:

```env
# Contact form email configuration
CONTACT_EMAIL_FROM=noreply@manala.co.za
CONTACT_EMAIL_TO=info@manala.co.za

# Resend API (optional, for email sending)
RESEND_API_KEY=re_your_key_here

# Next.js environment
NODE_ENV=development
```

### 4. Run the Development Server

```bash
# Start the dev server on port 3000
bun run dev

# Or with npm
npm run dev
```

The site will be available at **http://localhost:3000**

### 5. Verify Installation

- Homepage loads at http://localhost:3000
- Contact form is functional
- No console errors appear
- All images load properly

## Useful Development Commands

```bash
# Start dev server
bun run dev

# Run linting
bun run lint

# Build for production (generates .next/standalone)
bun run build

# Start production server
bun run start

# Database commands (if using Prisma)
bun run db:push        # Push schema changes
bun run db:generate    # Generate Prisma client
bun run db:migrate     # Run migrations
```

## Troubleshooting

### Port 3000 Already in Use

```bash
# Kill the process on port 3000
lsof -ti:3000 | xargs kill -9

# Or specify a different port
bun run dev --port 3001
```

### Dependencies Won't Install

```bash
# Clear cache and reinstall
bun install --no-cache

# Or with npm
rm -rf node_modules package-lock.json
npm install
```

### Images Not Loading

Check that the environment has access to Vercel Blob storage URLs in `next.config.ts`.

## Browser DevTools

Open DevTools with **F12** or **Cmd+Option+I** (Mac) to:
- Debug JavaScript
- Inspect network requests
- Check console for errors
- Test responsive design

## Next Steps

- Read [DEVELOPMENT.md](./DEVELOPMENT.md) for coding patterns and guidelines
- Read [ARCHITECTURE.md](./ARCHITECTURE.md) to understand the project structure
- Check [README.md](./README.md) for tech stack details
