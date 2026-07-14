# Deployment & Hosting Guide

Complete instructions for deploying the Manala & Co website to production environments.

## Hosting Options

### Option 1: Vercel (Recommended)

Vercel is the official Next.js hosting platform with automatic deployments.

**Setup:**

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" → Import your GitHub repository
4. Select root directory: `.`
5. Environment variables: Add from `.env.example`
6. Deploy

**Automatic Deployments:**
- Pushes to `main` branch automatically deploy to production
- Pull requests get preview deployments
- Rollbacks available in Vercel dashboard

**Domain Setup:**
1. In Vercel dashboard, go to Settings → Domains
2. Add your domain (e.g., `manala.co.za`)
3. Follow DNS setup instructions
4. SSL certificate auto-generates

### Option 2: Custom Server (AWS, DigitalOcean, etc.)

**Build for standalone deployment:**

```bash
bun run build
```

This creates `.next/standalone` with all dependencies bundled.

**Deploy to server:**

```bash
# Copy the build to your server
scp -r .next/standalone user@server:/app/

# On the server, start the app
cd /app
NODE_ENV=production node server.js
```

**Configure reverse proxy (Nginx):**

```nginx
upstream next_app {
  server 127.0.0.1:3000;
}

server {
  listen 80;
  server_name manala.co.za;
  
  # Redirect HTTP to HTTPS
  return 301 https://$server_name$request_uri;
}

server {
  listen 443 ssl http2;
  server_name manala.co.za;
  
  ssl_certificate /etc/letsencrypt/live/manala.co.za/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/manala.co.za/privkey.pem;
  
  location / {
    proxy_pass http://next_app;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

**SSL Certificate (Let's Encrypt):**

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --nginx -d manala.co.za -d www.manala.co.za

# Auto-renewal (runs daily)
sudo systemctl enable certbot.timer
```

### Option 3: Docker Container

**Create Dockerfile:**

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY . .
RUN bun install
RUN bun run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/static ./.next/static

ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "server.js"]
```

**Build and deploy:**

```bash
# Build image
docker build -t manala-website .

# Run container
docker run -p 3000:3000 -e NODE_ENV=production manala-website

# Push to Docker Hub
docker tag manala-website your-username/manala-website
docker push your-username/manala-website
```

## Environment Variables

Set these in your hosting platform:

```env
# Email configuration
CONTACT_EMAIL_FROM=noreply@manala.co.za
CONTACT_EMAIL_TO=info@manala.co.za
RESEND_API_KEY=re_your_production_key

# Node environment
NODE_ENV=production

# Optional: Analytics, monitoring, etc.
NEXT_PUBLIC_ANALYTICS_ID=...
```

## Domain Configuration

**DNS Records for `manala.co.za`:**

```
Record Type: A
Name: @
Value: [Your IP or Vercel IP]
TTL: 3600

Record Type: CNAME
Name: www
Value: [Your domain or Vercel CNAME]
TTL: 3600

Record Type: MX
Name: @
Value: mail.your-provider.com
Priority: 10
TTL: 3600
```

## SSL/TLS Certificate

**For Vercel:** Auto-generated, no action needed.

**For custom servers:**
- Use Let's Encrypt (free)
- Renews automatically with Certbot
- Enforce HTTPS redirect

## Performance Optimization

The site is optimized for production:

- Image optimization (AVIF/WebP)
- Code splitting and lazy loading
- CDN caching headers set
- Compression enabled
- Tree-shaking of unused code

## Monitoring & Logs

**Vercel:**
- Dashboard at vercel.com/dashboard
- Real-time logs in project settings
- Error tracking built-in

**Custom server:**

```bash
# View application logs
tail -f /app/server.log

# System logs
journalctl -u manala-website -f
```

## Rollback Procedures

**Vercel:**
1. Go to Deployments tab
2. Click on previous deployment
3. Click "Promote to Production"

**Custom server:**

```bash
# Keep previous build backed up
mv .next/standalone .next/standalone-backup
# Deploy new version
# If issues, restore previous
mv .next/standalone-backup .next/standalone
```

## Backup & Recovery

**Database backups (if using):**
```bash
# Backup Prisma database
cp prisma/data.db prisma/data.db.backup
```

**Code backups:**
- GitHub is your primary backup
- Use GitHub releases for version tagging
- Create deployment tags before major changes

## Troubleshooting Deployments

**Build fails:**
- Check logs in Vercel dashboard
- Ensure all environment variables are set
- Verify Node.js version compatibility

**Site is slow:**
- Check CDN cache settings
- Review Core Web Vitals in Vercel Analytics
- Enable image optimization

**Email not sending:**
- Verify RESEND_API_KEY is correct
- Check email configuration in environment
- Review Resend dashboard for bounces
