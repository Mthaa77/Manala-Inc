# Documentation Index

Welcome to the Manala & Co website codebase! This document serves as a central hub to help you navigate the comprehensive documentation available for this project.

## Quick Start (5 minutes)

New to the project? Start here:

1. **[SETUP.md](./SETUP.md)** - Get the project running locally
   - Prerequisites and system requirements
   - Installation steps
   - Running the development server
   - Troubleshooting common issues

2. **[README.md](./README.md)** - Project overview
   - Tech stack summary
   - Key features
   - Quick reference guide

## For Developers

### Understanding the Codebase

3. **[ARCHITECTURE.md](./ARCHITECTURE.md)** - How the project is structured
   - Directory structure and organization
   - Component hierarchy
   - Data flow patterns
   - Styling system and design tokens
   - State management approach
   - API routes
   - Performance optimizations

### Development & Coding

4. **[DEVELOPMENT.md](./DEVELOPMENT.md)** - Coding guidelines and best practices
   - Code quality standards
   - TypeScript patterns
   - Component structure
   - Naming conventions
   - Styling guidelines (Tailwind CSS)
   - Form validation (Zod)
   - Git workflow
   - Testing checklist
   - Debugging techniques
   - Accessibility requirements

### Building & Deploying

5. **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Complete deployment guide
   - Hosting options (Vercel, custom servers, Docker)
   - Build process
   - Environment configuration
   - Domain setup and DNS
   - SSL/TLS certificates
   - Performance optimization for production
   - Monitoring and logs
   - Rollback procedures
   - Backup and recovery

## Feature-Specific Documentation

### Homepage & Hero
- Premium hero component with carousel
- Text animation loop
- 3D background with React Three Fiber
- Location-based carousel rotation

### Forms & Contact
- Contact form with React Hook Form
- Zod validation
- API rate limiting
- Email sending via Resend

### SEO & Legal
- Metadata and Open Graph tags
- Sitemap generation
- Robots.txt configuration
- Privacy Notice (POPIA compliant)
- PAIA Manual
- Terms of Use

## File Structure Reference

```
/
├── SETUP.md                    ← Start here for local setup
├── DEVELOPMENT.md              ← Coding guidelines
├── DEPLOYMENT.md               ← Hosting & deployment
├── ARCHITECTURE.md             ← Project structure
├── DOCUMENTATION_INDEX.md      ← This file
├── README.md                   ← Project overview
│
├── src/
│   ├── app/                    ← Next.js app routes
│   ├── components/             ← Reusable components
│   ├── data/                   ← Content data files
│   ├── lib/                    ← Utilities & helpers
│   └── env.ts                  ← Environment validation
│
├── public/                     ← Static assets
├── prisma/                     ← Database schema (optional)
├── .vercel/                    ← Vercel configuration
└── package.json                ← Dependencies & scripts
```

## Key Technologies

| Technology | Purpose | Documentation |
|---|---|---|
| Next.js 16 | Framework | [nextjs.org](https://nextjs.org) |
| React 19 | UI Library | [react.dev](https://react.dev) |
| TypeScript 5 | Type Safety | [typescriptlang.org](https://www.typescriptlang.org) |
| Tailwind CSS 4 | Styling | [tailwindcss.com](https://tailwindcss.com) |
| shadcn/ui | Components | [ui.shadcn.com](https://ui.shadcn.com) |
| Framer Motion | Animations | [framer.com/motion](https://www.framer.com/motion) |
| React Three Fiber | 3D Graphics | [docs.pmnd.rs/react-three-fiber](https://docs.pmnd.rs/react-three-fiber) |
| React Hook Form | Forms | [react-hook-form.com](https://react-hook-form.com) |
| Zod | Validation | [zod.dev](https://zod.dev) |

## Common Tasks

### Adding a New Page
1. Create file in `src/app/[section]/page.tsx`
2. Add metadata (SEO tags)
3. Import components
4. Update navigation if needed
5. See [DEVELOPMENT.md](./DEVELOPMENT.md) for full guide

### Updating Content
1. Edit content files in `src/data/`
2. Changes auto-reflect on pages that import them
3. Example files:
   - `team.ts` - Team members
   - `practiceAreas.ts` - Practice areas
   - `insights.ts` - Blog articles

### Styling a Component
1. Use Tailwind CSS utility classes
2. Reference color tokens from `src/app/globals.css`
3. Use `clamp()` for responsive sizing
4. See [DEVELOPMENT.md](./DEVELOPMENT.md) for styling guidelines

### Creating a New Component
1. Create file in `src/components/`
2. Use TypeScript interfaces for props
3. Export as named export
4. See [DEVELOPMENT.md](./DEVELOPMENT.md) for component structure

### Deploying to Production
1. Push to GitHub
2. Vercel auto-deploys, OR manually deploy via [DEPLOYMENT.md](./DEPLOYMENT.md)
3. Monitor via Vercel dashboard
4. Rollback available if needed

## Environment Variables

Required environment variables (see `.env.example`):

```env
# Email configuration
CONTACT_EMAIL_FROM=noreply@manala.co.za
CONTACT_EMAIL_TO=info@manala.co.za
RESEND_API_KEY=re_your_key

# Development
NODE_ENV=development
```

See [SETUP.md](./SETUP.md) and [DEPLOYMENT.md](./DEPLOYMENT.md) for details.

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes & commit
git add .
git commit -m "feat: describe changes"

# Push & create PR
git push origin feature/my-feature
```

See [DEVELOPMENT.md](./DEVELOPMENT.md) for commit message format.

## Performance Metrics

Target performance metrics:
- **LCP** (Largest Contentful Paint): < 2.5s
- **INP** (Interaction to Next Paint): < 200ms
- **CLS** (Cumulative Layout Shift): < 0.1

Monitor via Vercel Analytics dashboard.

## Troubleshooting

### Setup Issues
- See [SETUP.md](./SETUP.md) Troubleshooting section

### Build Errors
- See [DEPLOYMENT.md](./DEPLOYMENT.md) "Troubleshooting Deployments"

### Styling Problems
- Check [DEVELOPMENT.md](./DEVELOPMENT.md) "Styling Guidelines"
- Review Tailwind configuration in `tailwind.config.ts`

### Performance Issues
- Read [ARCHITECTURE.md](./ARCHITECTURE.md) "Performance Optimizations"
- Check Vercel Analytics

## Getting Help

1. Check relevant documentation files (use index above)
2. Search codebase for similar patterns
3. Review GitHub issues
4. Create new issue with details and context

## Resources

- **Official Docs**: Links in Technologies section above
- **Code Examples**: Check `src/components/` and `src/app/` directories
- **Best Practices**: See [DEVELOPMENT.md](./DEVELOPMENT.md)
- **Video Tutorials**: Available on official framework documentation sites

## Feedback & Contributions

This documentation is a living document. If you find:
- **Outdated information** - Create an issue or PR
- **Unclear sections** - Suggest improvements
- **Missing documentation** - Add the relevant docs

Keep documentation up-to-date as the project evolves!

---

**Last Updated**: July 14, 2026

**Designed and Developed by**: Carter Digitals ([WhatsApp: +27724026893](https://wa.me/27724026893))
