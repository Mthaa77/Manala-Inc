# Architecture & Project Structure

Comprehensive guide to the Manala & Co website codebase architecture.

## Directory Structure

```
manala-website/
├── src/
│   ├── app/                    # Next.js 16 App Router
│   │   ├── layout.tsx          # Root layout (fonts, navbar, footer, providers)
│   │   ├── page.tsx            # Homepage
│   │   ├── globals.css         # Tailwind theme + design tokens
│   │   ├── sitemap.ts          # SEO sitemap generation
│   │   ├── robots.ts           # SEO robots.txt
│   │   ├── (pages)/            # Public pages group
│   │   │   ├── about/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── team/page.tsx
│   │   │   ├── practice-areas/page.tsx
│   │   │   ├── insights/page.tsx
│   │   │   ├── notable-matters/page.tsx
│   │   │   └── [slug]/ pages
│   │   ├── (legal)/            # Legal pages group
│   │   │   ├── privacy-notice/page.tsx
│   │   │   ├── paia-manual/page.tsx
│   │   │   └── terms-of-use/page.tsx
│   │   └── api/                # API routes
│   │       └── contact/route.ts # Contact form submission
│   │
│   ├── components/             # React components (reusable & page-specific)
│   │   ├── site/               # Site-wide components
│   │   │   ├── navbar.tsx      # Main navigation
│   │   │   ├── footer.tsx      # Footer with CTAs
│   │   │   ├── premium-logo.tsx # Firm logo component
│   │   │   ├── contact-form.tsx # Contact form (RHF + Zod)
│   │   │   ├── cta-button.tsx  # Call-to-action button
│   │   │   ├── cta-section.tsx # CTA section component
│   │   │   ├── legal-layout.tsx # Legal page wrapper
│   │   │   └── ...
│   │   ├── home/               # Homepage sections
│   │   │   ├── premium-hero.tsx # Hero with carousel
│   │   │   ├── ceo-welcome.tsx # CEO message
│   │   │   ├── notable-matters-section.tsx # Featured cases
│   │   │   ├── premium-logo.tsx
│   │   │   └── ...
│   │   ├── pages/              # Full-page components
│   │   │   └── notable-matters-content.tsx # Notable matters page
│   │   ├── ui/                 # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ... (50+ components)
│   │   └── three/              # React Three Fiber 3D scenes
│   │       ├── cinematic-hero.tsx
│   │       └── ...
│   │
│   ├── data/                   # Content & configuration data
│   │   ├── siteConfig.ts       # Site metadata, contact, navigation
│   │   ├── practiceAreas.ts    # 5 practice areas with details
│   │   ├── team.ts            # Team members & bios
│   │   ├── insights.ts        # Blog/insight articles
│   │   ├── faqs.ts            # FAQ content
│   │   └── notableMaters.ts   # Notable cases/matters
│   │
│   ├── lib/                    # Utilities & helpers
│   │   ├── utils.ts           # cn() class merge, formatters
│   │   ├── api-client.ts      # Fetch wrapper with error handling
│   │   ├── validation.ts      # Zod schemas for forms
│   │   └── constants.ts       # Global constants
│   │
│   └── env.ts                 # Environment variable validation
│
├── public/                     # Static assets
│   ├── images/                # Product/hero images
│   ├── logos/                 # Brand logos
│   ├── icons/                 # SVG icons
│   └── fonts/                 # Woff2 fonts (if self-hosted)
│
├── prisma/                    # Database schema (optional)
│   └── schema.prisma
│
├── .vercel/                   # Vercel configuration
├── .github/                   # GitHub workflows & CI/CD
├── .env.example              # Environment variables template
├── next.config.ts            # Next.js configuration
├── tailwind.config.ts        # Tailwind theme configuration
├── tsconfig.json             # TypeScript configuration
├── components.json           # shadcn/ui registry
└── package.json              # Dependencies & scripts
```

## Component Hierarchy

### Root Layout (`src/app/layout.tsx`)
- Loads fonts (Cormorant Garamond, Inter, Jakarta)
- Applies global Tailwind theme
- Wraps with providers (NextThemes, Toaster)
- Renders `<Navbar />` and `<Footer />`
- Renders `{children}` (page content)

### Homepage (`src/app/page.tsx`)
Renders sections in order:
1. `<PremiumHero />` - Carousel hero with text loop
2. `<TrustRow />` - Credentials/badges
3. `<ImpactStatsBanner />` - Statistics
4. `<WelcomeTriage />` - Firm intro
5. `<CEOWelcome />` - Leadership message
6. `<NotableMatterSection />` - Featured cases
7. `<ValueProposition />` - Why choose us
8. `<BookingConsultation />` - CTA section

### Data Flow

```
Data Files (src/data/*.ts)
        ↓
Components (src/components/*)
        ↓
Pages (src/app/*/page.tsx)
        ↓
Root Layout (src/app/layout.tsx)
        ↓
Browser
```

All content comes from `src/data/`, making updates centralized.

## Styling & Design Tokens

**Tailwind Configuration** (`tailwind.config.ts`):
- 4 main colors: charcoal, ivory, brass, forest
- Custom spacing scale
- Extended shadows
- Animation definitions

**Design Tokens** (`src/app/globals.css`):

```css
@theme {
  --color-background: #1a1a1a;
  --color-foreground: #f5f5f5;
  --color-brass: #a8a857;
  /* ... more tokens ... */
}
```

## State Management

**Client-side state:**
- **Zustand** - For complex component state
- **React hooks** (useState) - For simple component state
- **Context API** - For theme (next-themes)

**Server state:**
- **React Query** - For API data fetching & caching
- **Server Components** (RSC) - For server-side rendering

## Form Handling

**Contact Form** (`src/components/site/contact-form.tsx`):
- **React Hook Form** - Form state management
- **Zod** - Validation schema
- **API Route** - Form submission handler

Validation happens:
1. Client-side (instant feedback)
2. Server-side (security, final check)

## API Routes

### POST `/api/contact`

Handles contact form submissions:

```typescript
// Request body
{
  name: string
  email: string
  phone: string
  message: string
  subject?: string
}

// Response
{
  success: boolean
  message: string
  data?: { id: string }
}
```

**Rate limiting:** 5 requests per IP per hour

## Image Optimization

**Next.js Image Component** (`next/image`):
- Lazy loading
- Responsive sizing
- Format optimization (AVIF → WebP → JPEG)
- Automatic srcset generation

**External images:**
- Stored in Vercel Blob storage
- Domain whitelisted in `next.config.ts`
- Cached for 1 year (immutable)

## SEO Implementation

**Meta tags** (set in layout + page components):
- Title, description, keywords
- Open Graph (social sharing)
- Twitter Card tags
- Canonical URLs

**Sitemap** (`src/app/sitemap.ts`):
- Auto-generated at build time
- Includes all pages and dynamic routes

**Robots** (`src/app/robots.ts`):
- Instructs search engines which pages to crawl

## Performance Optimizations

1. **Image optimization** - AVIF/WebP, lazy loading
2. **Code splitting** - Dynamic imports for heavy components
3. **CSS-in-JS** - Tailwind with atomic CSS
4. **Bundle analysis** - Regular checks for bloat
5. **Caching headers** - Set in next.config.ts
6. **Compression** - Gzip/Brotli enabled
7. **Font optimization** - WOFF2 format, system fallbacks

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Accessibility

- Semantic HTML (`<header>`, `<main>`, `<footer>`)
- ARIA labels and roles
- Keyboard navigation support
- Color contrast (WCAG AA)
- Screen reader testing

## Security Considerations

- **CSRF protection** - Vercel platform handles
- **XSS prevention** - React auto-escapes, Zod validates
- **SQL injection** - Not applicable (no direct DB in routes)
- **Rate limiting** - On contact form API
- **Environment variables** - Sensitive data never exposed to client

## Git Workflow

```
main branch (production)
  ↓
Deploy to vercel.com (automatic)
  ↓
GitHub Actions CI/CD
  ↓
Lint & type check passing
```

## Future Scaling Considerations

- Add database (Prisma + PostgreSQL) for dynamic content
- Implement caching layer (Redis) for frequently accessed data
- Set up analytics (Vercel Analytics, Google Analytics)
- Add CDN for global distribution
- Consider JAMstack headless CMS for blog content
