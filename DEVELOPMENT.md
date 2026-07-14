# Development Guidelines & Patterns

Best practices and coding patterns for contributing to the Manala & Co website.

## Code Quality Standards

### TypeScript Strictness

All TypeScript files should be strictly typed:

```typescript
// ❌ Avoid: any types
function handleClick(e: any) { }

// ✅ Use: specific types
interface ClickEvent extends React.MouseEvent<HTMLButtonElement> {}
function handleClick(e: ClickEvent) { }
```

### Component Structure

```typescript
// 1. Imports
import { useState } from 'react';
import { Button } from '@/components/ui/button';

// 2. Type definitions
interface ComponentProps {
  title: string;
  onClose?: () => void;
}

// 3. Component
export function MyComponent({ title, onClose }: ComponentProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <h1>{title}</h1>
      <Button onClick={() => setIsOpen(!isOpen)}>Toggle</Button>
    </div>
  );
}
```

### Naming Conventions

```typescript
// Components: PascalCase
export function UserProfile() { }

// Hooks: camelCase, prefix with 'use'
export function useLocalStorage(key: string) { }

// Utilities: camelCase
export function formatDate(date: Date) { }

// Constants: UPPER_SNAKE_CASE
const MAX_RETRIES = 3;

// Private functions: camelCase, prefix with underscore
function _parseResponse(data: unknown) { }
```

## Adding New Pages

1. **Create the page file:**

```bash
mkdir -p src/app/my-page
touch src/app/my-page/page.tsx
```

2. **Add metadata:**

```typescript
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Page | Manala & Co',
  description: 'Page description for SEO',
};

export default function Page() {
  return <div>Page content</div>;
}
```

3. **Add to navigation** (if applicable in `src/data/siteConfig.ts`)

## Adding New Components

1. **Create the component file:**

```bash
touch src/components/site/my-component.tsx
```

2. **Export as named export:**

```typescript
export function MyComponent() {
  return <div>Content</div>;
}
```

3. **Import in page/parent:**

```typescript
import { MyComponent } from '@/components/site/my-component';

export default function Page() {
  return <MyComponent />;
}
```

## Styling Guidelines

### Tailwind CSS

```typescript
// ✅ Use Tailwind utility classes
<div className="flex items-center gap-4 p-6 rounded-lg bg-ivory/10">

// ✅ Use clamp() for responsive sizing
<h1 className="text-[clamp(2rem, 5vw, 4rem)]">

// ✅ Use Tailwind prefix for hover states
<button className="bg-brass hover:bg-brass-light transition-colors">

// ❌ Avoid inline styles
<div style={{ display: 'flex', gap: '1rem' }}>

// ❌ Avoid arbitrary colors (not in theme)
<div className="bg-[#a8a857]"> {/* Use bg-brass instead */}
```

### Dark Mode

All components support dark mode via next-themes:

```typescript
<div className="bg-white dark:bg-slate-900">
  {/* automatically switches based on system preference */}
</div>
```

## Form Validation

Use Zod schemas for form validation:

```typescript
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, 'Name too short'),
  email: z.string().email('Invalid email'),
  message: z.string().min(10, 'Message too short'),
});

type ContactFormData = z.infer<typeof contactSchema>;
```

## Error Handling

```typescript
// API routes should return consistent error format
export async function POST(request: Request) {
  try {
    const data = await request.json();
    // process
    return Response.json({ success: true, data });
  } catch (error) {
    console.error('[API Error]', error);
    return Response.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

## Git Workflow

```bash
# 1. Create feature branch
git checkout -b feature/my-feature

# 2. Make changes
git add .
git commit -m "feat: add my feature"

# 3. Push to GitHub
git push origin feature/my-feature

# 4. Create Pull Request on GitHub
# → Automated tests run
# → Code review
# → Merge to main

# 5. Automatic deployment to production
```

### Commit Message Format

```
type(scope): description

feat(hero): add carousel animation
fix(footer): correct link color
docs(setup): update installation guide
refactor(api): simplify contact route
style(navbar): update spacing
```

Types: `feat`, `fix`, `docs`, `refactor`, `style`, `test`, `chore`

## Testing

### Manual Testing Checklist

- [ ] Responsive design (mobile, tablet, desktop)
- [ ] All links work
- [ ] Forms validate and submit
- [ ] Images load correctly
- [ ] No console errors
- [ ] Accessibility (keyboard nav, screen reader)
- [ ] Performance (PageSpeed score)

### Automated Testing (Future)

```bash
# Run tests (when implemented)
bun test

# Watch mode
bun test --watch

# Coverage report
bun test --coverage
```

## Performance Optimization

### Image Optimization

```typescript
import Image from 'next/image';

// Always specify width/height for performance
<Image
  src="/images/logo.png"
  alt="Manala logo"
  width={200}
  height={50}
  priority // For above-the-fold images
/>
```

### Code Splitting

```typescript
// Lazy load heavy components
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
});
```

### Data Fetching

```typescript
// Server Component (fetch server-side)
async function Data() {
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();
  return <div>{data}</div>;
}

// Client Component (fetch client-side with React Query)
import { useQuery } from '@tanstack/react-query';

function DataClient() {
  const { data, isLoading } = useQuery({
    queryKey: ['data'],
    queryFn: async () => {
      const res = await fetch('/api/data');
      return res.json();
    },
  });

  return <div>{data}</div>;
}
```

## Debugging

### Using Console Logs

```typescript
// Use prefixed console logs for easy filtering
console.log('[MyComponent] Rendered');
console.error('[API Error] Failed to fetch');
console.warn('[Deprecation] Use new API');
```

### React DevTools

- Install React DevTools browser extension
- Inspect component hierarchy
- Check props and state
- Profile performance

### Network Tab

- Check API requests/responses
- Monitor image loading
- Track failed requests

## Accessibility (a11y)

### Semantic HTML

```typescript
// ✅ Good
<header>Navigation</header>
<main>Page content</main>
<footer>Footer</footer>

// ❌ Bad
<div className="header">Navigation</div>
<div className="main">Page content</div>
```

### ARIA Labels

```typescript
// ✅ For icon-only buttons
<button aria-label="Close menu">
  <XIcon />
</button>

// ✅ For complex regions
<div role="region" aria-label="Recent posts">

// ❌ Avoid redundant labels
<button aria-label="Click button">Click me</button>
```

### Color Contrast

- Minimum WCAG AA: 4.5:1 ratio
- Large text: 3:1 ratio
- Use tools: WebAIM Contrast Checker

## Documentation

### JSDoc Comments

```typescript
/**
 * Formats a date string to locale-specific format
 * @param date - The date to format
 * @param locale - Language code (default: 'en-US')
 * @returns Formatted date string
 * @example
 * formatDate(new Date(), 'en-ZA') // 14/07/2026
 */
export function formatDate(date: Date, locale = 'en-US'): string {
  return date.toLocaleDateString(locale);
}
```

### README Files

Create README.md in complex directories:

```markdown
# Components/Three

3D scenes using React Three Fiber.

## Components

- `CinematicHero.tsx` - Hero scene with lighting
- `Model.tsx` - 3D model loader

## Usage

```typescript
import { CinematicHero } from '@/components/three/CinematicHero';
```

## Troubleshooting

- Scene not rendering? Check camera position
- Models not loading? Verify file path
```

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Web Accessibility](https://www.w3.org/WAI/)

## Getting Help

1. Check existing issues on GitHub
2. Search documentation
3. Ask in team chat/discussions
4. Create a new issue with details
