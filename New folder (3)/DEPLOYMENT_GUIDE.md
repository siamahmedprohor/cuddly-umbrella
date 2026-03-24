# Portfolio Website Deployment Guide

Complete guide to deploy your portfolio website to various platforms.

## Quick Start Summary

| Platform | Difficulty | Cost | Setup Time |
|----------|-----------|------|-----------|
| **Netlify** | ⭐ Easy | Free | 5 mins |
| **Vercel** | ⭐ Easy | Free | 5 mins |
| **GitHub Pages** | ⭐ Easy | Free | 10 mins |
| **Traditional Hosting** | ⭐⭐ Medium | $3-10/mo | 15 mins |
| **AWS / GCP / Azure** | ⭐⭐⭐ Advanced | Variable | 30+ mins |

---

## 🌐 Netlify Deployment (Recommended)

### Why Netlify?
- ✅ Easiest setup
- ✅ Free HTTPS & CDN
- ✅ Automatic deployments from Git
- ✅ Built-in form handling
- ✅ Generous free tier
- ✅ One-click rollbacks

### Step 1: Prepare Your Repository

```bash
# Initialize git repository
cd your-portfolio-directory
git init
git add .
git commit -m "Initial portfolio site"
```

### Step 2: Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click **"New repository"** in top-right corner
3. Name it: `portfolio` or `my-portfolio`
4. Click **"Create repository"**
5. Copy the repository URL

### Step 3: Push to GitHub

```bash
# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

### Step 4: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click **"Sign up"** and select **"Sign up with GitHub"**
3. Authorize Netlify to access your repositories
4. Click **"New site from Git"**
5. Select **GitHub** as provider
6. Choose your **portfolio repository**
7. Configure build settings:
   - **Build command**: (leave empty)
   - **Publish directory**: `.`
8. Click **"Deploy site"**

**Your site is now live!** 🎉

### Step 5: Custom Domain (Optional)

1. In Netlify dashboard, go to **Domain settings**
2. Click **"Add custom domain"**
3. Enter your domain name
4. Follow instructions to update DNS records
5. Netlify will automatically issue SSL certificate

---

## 🚀 Vercel Deployment

### Advantages
- ✅ Optimized for static sites
- ✅ Global edge network
- ✅ Instant cache invalidation
- ✅ Excellent performance scores

### Step 1: Push to GitHub

Follow steps 1-3 from Netlify guide above.

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign up"** → Select **"Continue with GitHub"**
3. Authorize Vercel
4. Click **"New Project"**
5. Select your **portfolio repository**
6. Click **"Import"**
7. Click **"Deploy"** (default settings work fine)

**Your site is live!** 🎉

### Command-line Alternative

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project directory
vercel
```

---

## 📄 GitHub Pages Deployment

### For those who prefer GitHub

1. **Create a special repository**:
   - Name: `USERNAME.github.io` (replace USERNAME)
   - Example: `john-doe.github.io`
   - Make it **PUBLIC**

2. **Clone the repository**:
```bash
git clone https://github.com/USERNAME/USERNAME.github.io.git
cd USERNAME.github.io
```

3. **Copy portfolio files**:
```bash
# Copy all files to the repository directory
cp -r ../portfolio/* .
```

4. **Push to GitHub**:
```bash
git add .
git commit -m "Add portfolio"
git push origin main
```

5. **Access your site**:
   - Site is automatically live at: `https://USERNAME.github.io`

### Using Project Site

If you want to use a regular repository:

1. Create repository called `portfolio`
2. Push files to `main` branch
3. Go to **Settings** → **Pages**
4. Select **"Deploy from a branch"**
5. Choose `main` branch
6. Site will be at: `https://USERNAME.github.io/portfolio`

---

## 🏢 Traditional Web Hosting

### Popular Providers

**Budget Options** ($1-5/month):
- Bluehost
- DreamHost
- Hostinger
- A2 Hosting

**Quality Mid-Range** ($5-15/month):
- Siteground
- Kinsta
- WP Engine
- Cloudways

**Premium** ($15+/month):
- AWS Lightsail
- Linode
- DigitalOcean App Platform
- Heroku

### Basic FTP Upload Method

1. **Get FTP credentials** from your host's control panel

2. **Download FTP client**:
   - FileZilla (free)
   - Cyberduck (free)
   - WinSCP (free)
   - Transmit (paid)

3. **Connect to FTP**:
   - Server: Your FTP host
   - Username: FTP username from control panel
   - Password: FTP password
   - Port: Usually 21 (or 22 for SFTP)

4. **Upload files**:
   - Navigate to `public_html` folder
   - Drag and drop all portfolio files
   - Upload entire folder structure

5. **Access your site**:
   - Visit `http://yourdomain.com`

### Using SSH/Terminal

```bash
# Connect to server
ssh username@yourserver.com

# Navigate to web root
cd public_html

# Upload files (from your local machine)
scp -r ./* username@yourserver.com:~/public_html/

# Set permissions
chmod -R 755 public_html
chmod -R 644 public_html/*.html
chmod -R 644 public_html/css/*.css
chmod -R 644 public_html/js/*.js
```

### Enable HTTPS

1. **Get SSL Certificate** (often free):
   - Let's Encrypt
   - Your host's control panel (usually free for .com domains)
   - Paid certificates for extra security

2. **Install certificate**:
   - Most hosts have point-and-click SSL installation
   - Check your control panel (cPanel, Plesk, etc.)

3. **Force HTTPS**:
   - Update in `.htaccess`:
```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteCond %{HTTPS} off
    RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>
```

---

## ☁️ AWS / GCP / Azure Deployment

### AWS S3 + CloudFront (Recommended)

#### Step 1: Set up S3 Bucket

```bash
# Install AWS CLI
pip install awscli

# Configure credentials
aws configure

# Create bucket
aws s3 mb s3://your-portfolio-bucket-name

# Upload files
aws s3 sync . s3://your-portfolio-bucket-name
```

#### Step 2: Configure for Static Website

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicRead",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::your-bucket-name/*"
        }
    ]
}
```

#### Step 3: Set Up CloudFront

1. Go to CloudFront console
2. Create distribution
3. Set S3 bucket as origin
4. Configure SSL/HTTPS
5. Enable caching

### Google Cloud Storage

```bash
# Install Google Cloud SDK
curl https://sdk.cloud.google.com | bash

# Authenticate
gcloud auth login

# Create bucket
gsutil mb gs://your-portfolio-bucket

# Upload files
gsutil -m cp -r . gs://your-portfolio-bucket

# Make public
gsutil iam ch allUsers:objectViewer gs://your-portfolio-bucket
```

### Azure Static Web Apps

```bash
# Install Azure CLI
brew install azure-cli  # macOS
choco install azure-cli  # Windows

# Login
az login

# Create resource group
az group create --name portfolio --location eastus

# Create static web app
az staticwebapp create \
  --name my-portfolio \
  --resource-group portfolio \
  --source . \
  --location eastus
```

---

## 🔄 Continuous Integration/Deployment

### Automatic Deployments with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Netlify
        uses: nwtgck/actions-netlify@v2.0
        with:
          publish-dir: '.'
          production-branch: main
          github-token: ${{ secrets.GITHUB_TOKEN }}
          deploy-message: "Deploy from GitHub Actions"
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

### GitLab CI/CD

Create `.gitlab-ci.yml`:

```yaml
pages:
  stage: deploy
  script:
    - mkdir .public
    - cp -r * .public
    - mv .public public
  artifacts:
    paths:
      - public
  only:
    - main
```

---

## 📊 Performance Optimization After Deployment

### 1. Enable Gzip Compression

**Netlify**: Automatic
**Vercel**: Automatic
**Traditional hosting** (.htaccess):
```apache
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE text/javascript
    AddOutputFilterByType DEFLATE application/javascript
</IfModule>
```

### 2. Image Optimization

Use a free image compressor:
- [TinyPNG](https://tinypng.com) - Quick & easy
- [Squoosh](https://squoosh.app) - Advanced options
- [ImageOptim](https://imageoptim.com) - Mac app

### 3. Minify Assets

```bash
# Minify CSS
npm install -g cssnano-cli
cssnano css/styles.css > css/styles.min.css

# Minify JS
npm install -g uglify-js
uglifyjs js/script.js -o js/script.min.js
```

### 4. Monitor Performance

- [Google PageSpeed Insights](https://pagespeed.web.dev)
- [GTmetrix](https://gtmetrix.com)
- [WebPageTest](https://www.webpagetest.org)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)

---

## 🔍 SEO Setup After Deployment

1. **Submit to Google Search Console**:
   - Go to [search.google.com/search-console](https://search.google.com/search-console)
   - Add your domain
   - Submit `sitemap.xml`

2. **Submit to Bing Webmaster Tools**:
   - Go to [bing.com/webmasters](https://www.bing.com/webmasters)
   - Add site
   - Submit sitemap

3. **Add sitemap.xml** to root:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com</loc>
    <lastmod>2024-01-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

4. **Add robots.txt** to root:
```
User-agent: *
Allow: /
Sitemap: https://yourdomain.com/sitemap.xml
```

---

## 🐛 Troubleshooting Deployment

### Site shows 404 or blank page
- Check publish directory is correct
- Verify `index.html` is in root
- Check browser console for errors

### CSS/JS not loading
- Verify asset paths are relative (not absolute)
- Check file permissions (644 for files, 755 for directories)
- Clear browser cache

### Contact form not working
- For Netlify: Ensure form has `name="contact"`
- Check form submission in browser console
- Use alternative form service if needed

### Slow performance
- Compress images
- Minify CSS and JS
- Enable gzip compression
- Use CDN (CloudFront, Cloudflare)

### SSL/HTTPS certificate errors
- Wait 24-48 hours for certificate propagation
- Clear browser cache
- Try different browser
- Check certificate is installed on your domain

---

## 📝 Domain Registration

### Recommended Registrars
- **Namecheap** - Good prices, excellent support
- **Google Domains** - Simple, integrated with Google tools
- **GoDaddy** - Popular but pricy
- **Porkbun** - Affordable with good features

### Steps to Connect Custom Domain

1. **Register domain** on registrar
2. **Get DNS records** from your hosting provider
3. **Update nameservers** in registrar dashboard
4. **Wait** for DNS propagation (up to 48 hours)
5. **Verify** domain is connected

---

## ✅ Post-Launch Checklist

- [ ] Site is live and accessible
- [ ] All CSS and JS are loading
- [ ] Images are displaying correctly
- [ ] Contact form is working
- [ ] Mobile responsiveness is good
- [ ] All links are functional
- [ ] Social media links are correct
- [ ] Meta tags are descriptive
- [ ] Google Search Console is set up
- [ ] Analytics (Google Analytics) is installed
- [ ] Backups are configured
- [ ] SSL certificate is active
- [ ] Performance score is 90+
- [ ] SEO is optimized

---

**Questions? Check the main README.md or consult documentation links provided!**
