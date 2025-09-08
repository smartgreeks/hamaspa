# Hama Spa Care Website

A premium spa website built with Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, and Framer Motion.

## Features

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom design tokens
- **shadcn/ui** for accessible components
- **Framer Motion** for smooth animations
- **Responsive design** optimized for all devices
- **SEO optimized** with metadata and schema
- **Bilingual support** (Greek/English)

## Tech Stack

- Framework: Next.js 15
- Language: TypeScript
- Styling: Tailwind CSS
- UI Components: shadcn/ui
- Animations: Framer Motion
- Icons: Lucide React
- Fonts: Playfair Display (headings), Lato (body)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd hama
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── favicon.ico
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── accordion.tsx
│   │   └── sheet.tsx
│   ├── Hero.tsx
│   ├── ServicesGrid.tsx
│   ├── SiteHeader.tsx
│   └── SiteFooter.tsx
├── data/
│   └── business.json
└── lib/
    └── utils.ts
```

## Customization

### Business Data

Edit `src/data/business.json` to update:
- Brand information
- Services
- Contact details
- Social media links
- SEO keywords

### Styling

- Design tokens are defined in `src/app/globals.css`
- Colors: Primary (#8B5CF6), Secondary (#EC4899), Accent (#F59E0B)
- Fonts: Playfair Display for headings, Lato for body

### Adding New Services

1. Update `business.json` with new service data
2. The ServicesGrid component will automatically render the new services

### Bilingual Support

The site is currently set to Greek (`lang="el"` in layout.tsx). To add English support:
1. Create translation dictionaries
2. Implement language switching logic
3. Update components to use translations

## SEO & Schema

- JSON-LD schema for LocalBusiness
- Meta tags for social sharing
- Sitemap generation with next-sitemap

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Other Platforms

- **Netlify**: Connect GitHub repo
- **Dokploy/Hetzner**: Use Docker build
- **Railway**: Connect GitHub repo

## Performance

- Lighthouse score target: ≥95 on Performance, SEO, Best Practices, Accessibility
- Optimized images with Next.js Image component
- Code splitting and lazy loading
- Minimal bundle size

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is private and proprietary.

## Contact

For questions or support, contact the development team.
