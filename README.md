# Architect Portfolio Website

A modern, professional architecture portfolio website inspired by BIG.dk, built with Next.js and deployed at **https://amplimux.com/architect/**

## 🌟 Features

### Architecture-Focused Design
- **Professional Layout**: Clean, minimalist design inspired by BIG.dk
- **Project Showcase**: Grid-based project display with filtering capabilities
- **Interactive Navigation**: Tab-based navigation with smooth animations
- **Responsive Design**: Fully responsive across all devices

### Key Pages
- **Home**: Featured projects and filterable project grid
- **Projects**: Individual project detail pages with galleries
- **About**: Company philosophy, values, and process
- **People**: Team member profiles and contact information
- **News**: Latest updates and achievements
- **Contact**: Contact form and office information

## 🚀 Live Site

**Visit**: https://amplimux.com/architect/

The site features:
- ✅ Fully functional navigation and UI components
- ✅ Interactive project filtering
- ✅ Responsive design with Tailwind CSS
- ✅ Professional animations with Framer Motion
- ✅ Optimized performance
- ✅ Modern architecture portfolio layout

## 🔧 Technical Stack

- **Frontend**: Next.js 15 with App Router
- **Styling**: Tailwind CSS with custom animations
- **Animations**: Framer Motion for smooth transitions
- **Deployment**: PM2 process management on AWS EC2
- **Server**: Nginx reverse proxy configuration
- **Port**: 5000 (proxied through nginx)

## 📁 Project Structure

```
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── about/              # About page
│   │   ├── contact/            # Contact page
│   │   ├── news/               # News page
│   │   ├── people/             # People page
│   │   ├── projects/[slug]/    # Dynamic project pages
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Home page
│   ├── components/             # Reusable components
│   │   ├── Header.tsx          # Navigation header
│   │   ├── Footer.tsx          # Site footer
│   │   ├── ProjectCard.tsx     # Project display card
│   │   └── ProjectFilter.tsx   # Project filtering
│   ├── data/                   # Data files
│   │   ├── projects.ts         # Project data
│   │   └── team.ts             # Team member data
│   └── types/                  # TypeScript definitions
├── ecosystem.config.js         # PM2 configuration
├── tailwind.config.js         # Tailwind CSS config
└── next.config.ts             # Next.js configuration
```

## 🛠️ Development

### Local Development
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### PM2 Process Management
```bash
# Start the application
pm2 start ecosystem.config.js

# Check status
pm2 status architect-portfolio

# View logs
pm2 logs architect-portfolio

# Restart
pm2 restart architect-portfolio
```

## 🌐 Deployment Details

### Nginx Configuration
The application is served through nginx at `/architect/` path with proper static asset handling.

### Production Setup
- **Environment**: AWS EC2
- **Process Manager**: PM2 with auto-restart
- **Build**: Production optimized with static generation
- **SSL**: Handled by nginx with existing amplimux.com certificate

---

*A modern architecture portfolio showcasing innovative design solutions and professional presentation.*
# archi
