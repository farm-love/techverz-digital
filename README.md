# TECHVERZ Digital Agency - Premium Next.js Template

A stunning, high-performance portfolio website template for digital marketing agencies featuring advanced animations, 3D elements, and modern UI design. Perfect for agencies, freelancers, and creative professionals looking to launch a professional website quickly.

## 🎯 What You Get

This is a complete, production-ready Next.js 14 template that you can customize and deploy immediately. No coding experience required, but helpful for advanced customizations.

## 🚀 Features

### Core Features
- ✨ **Modern UI/UX** - Clean, professional design with glassmorphism effects
- 🎨 **3D Animations** - Interactive Three.js scenes with floating geometric shapes
- 🎭 **Framer Motion** - Smooth page transitions and scroll animations
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- ⚡ **High Performance** - Optimized images, code splitting, and lazy loading
- 🎯 **SEO Optimized** - Meta tags, sitemap, robots.txt, and structured data
- 🔒 **Type Safe** - Built with TypeScript for better development experience

### Pages & Sections

#### Home Page
- Hero section with 3D animated background
- Services overview with interactive cards
- Animated stats counter
- Portfolio preview
- Client testimonials carousel
- Call-to-action section

#### Services Page
- Detailed service cards with expand/collapse functionality
- 7 comprehensive services:
  - Photo Editing
  - Video Editing
  - Reels Creation
  - Social Media Management
  - Social Media Reach
  - Ad Campaigns
  - SEO Marketing
- Process workflow visualization
- Pricing tiers

#### Portfolio Page
- Filterable project grid
- Case study modals with detailed information
- Before/After comparisons
- Project metrics and results
- Category filtering

#### Contact Page
- Multi-step form with validation
- Real-time form validation using Zod
- Contact information cards
- Social media links
- FAQ section

#### About Page
- Company story and mission
- Core values showcase
- Team member profiles
- Career opportunities section

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **Smooth Scrolling**: Lenis
- **Form Handling**: React Hook Form
- **Validation**: Zod
- **Charts**: Recharts
- **Icons**: Lucide React
- **Image Optimization**: Next.js Image

## 📦 Installation

1. **Extract the template**
   - Download and extract the ZIP file
   - Navigate to the project directory

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

> 💡 **Quick Start Guide**: See `QUICKSTART.md` for a detailed 5-minute setup guide.

## 🏗️ Project Structure

```
techverz-digital-agency/
├── app/                        # Next.js App Router pages
│   ├── about/                  # About page
│   ├── contact/                # Contact page
│   ├── portfolio/              # Portfolio page
│   ├── services/               # Services page
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global styles
│   ├── sitemap.ts              # SEO sitemap
│   └── robots.ts               # SEO robots.txt
├── components/                 # React components
│   ├── 3d/                     # Three.js 3D components
│   ├── about/                  # About page components
│   ├── contact/                # Contact page components
│   ├── portfolio/              # Portfolio components
│   ├── sections/               # Home page sections
│   ├── services/               # Services components
│   ├── Navigation.tsx          # Main navigation
│   ├── Footer.tsx              # Footer component
│   └── SmoothScroll.tsx        # Smooth scroll wrapper
├── lib/                        # Utility functions
│   └── utils.ts                # Helper functions
├── public/                     # Static assets
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
├── next.config.mjs             # Next.js configuration
└── package.json                # Dependencies

```

## 🎨 Customization

> 📖 **Detailed Guide**: See `CUSTOMIZATION.md` for comprehensive customization instructions.

### Quick Customization Checklist

1. **Company Name & Logo**
   - Edit `components/Navigation.tsx` (line 70)
   - Edit `components/Footer.tsx` (line 58)

2. **Contact Information**
   - Edit `components/contact/ContactInfo.tsx`
   - Edit `components/Footer.tsx`

3. **Social Media Links**
   - Edit `components/Footer.tsx` (social links array)
   - Edit `components/contact/ContactInfo.tsx`

4. **Colors**
   - Edit `tailwind.config.ts` to customize the color scheme
   - Primary colors (blue) and accent colors (purple/pink) can be customized

5. **Content**
   - **Services**: Edit `components/services/ServiceCards.tsx`
   - **Portfolio**: Edit `components/portfolio/PortfolioGrid.tsx`
   - **Team**: Edit `components/about/TeamSection.tsx`
   - **About Story**: Edit `components/about/AboutStory.tsx`

6. **Images**
   - Replace placeholder images in component files
   - Use high-quality images (min 1920x1080 for hero sections)
   - Optimize images before uploading

7. **SEO**
   - Update metadata in `app/layout.tsx`
   - Update page-specific metadata in individual page files
   - Update `app/sitemap.ts` with your domain
   - Update `app/robots.ts` with your domain

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Configure environment variables (if any)
4. Deploy!

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

Build command:
```bash
npm run build
```

Start command:
```bash
npm start
```

## ⚡ Performance Optimizations

### Implemented
- ✅ Image optimization with Next.js Image
- ✅ Code splitting and lazy loading
- ✅ Smooth scrolling with Lenis
- ✅ Optimized 3D rendering
- ✅ CSS optimization with Tailwind
- ✅ Font optimization with Next/Font

### Recommendations
- Use WebP format for images
- Implement CDN for static assets
- Enable compression in production
- Monitor with Lighthouse and Web Vitals

## 🔧 Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting
npm run lint         # Run ESLint
```

## 📝 Form Integration

The contact form is currently set up with client-side validation. To integrate with a backend:

1. **Option 1: API Route**
   - Create `app/api/contact/route.ts`
   - Add your email service (SendGrid, Resend, etc.)

2. **Option 2: Form Service**
   - Use services like Formspree, Formspark, or Web3Forms
   - Update form action in `components/contact/ContactForm.tsx`

3. **Option 3: Database**
   - Set up Prisma with your database
   - Store submissions for later review

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📚 Documentation

- **QUICKSTART.md** - Get started in 5 minutes
- **CUSTOMIZATION.md** - Detailed customization guide
- **DEPLOYMENT.md** - Deploy to any platform
- **PRODUCT_DESCRIPTION.md** - Full feature list

## 📄 License

This project is licensed under the MIT License - see `LICENSE` file for details.

You can use this template for:
- ✅ Personal projects
- ✅ Commercial projects
- ✅ Client projects
- ✅ Multiple projects

## 💬 Support

Need help customizing or have questions?
- Check the documentation files first
- Email support for personalized assistance
- Most customization tasks are covered in `CUSTOMIZATION.md`

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Three.js](https://threejs.org/)
- [Unsplash](https://unsplash.com/) for placeholder images

---

Built with ❤️ by TECHVERZ

