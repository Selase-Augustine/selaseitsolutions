# Selase I.T. Solutions - Modern Corporate Website

A fully functional, modern corporate website built with Next.js, TypeScript, and Tailwind CSS for Selase I.T. Solutions - a Ghana-based IT services company.

## Features

- **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS
- **Responsive Design**: Mobile-first approach with beautiful animations
- **Dark/Light Mode**: Theme toggle with localStorage persistence
- **Component-Based**: Reusable components for maintainability
- **SEO Optimized**: Meta tags and semantic HTML
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Performance**: Optimized images and lazy loading
- **Professional Design**: Blue and Gold color scheme with modern UI

## Pages

- **Home**: Hero section, services preview, testimonials, CTA
- **About**: Company overview, mission, team section
- **Services**: Detailed service descriptions with pricing
- **Pricing**: Pricing tables with feature comparison
- **Portfolio**: Project gallery with filtering
- **Contact**: Contact form with validation

## Services Covered

- IT Support & Solutions
- Web Development
- Graphic Design
- CAD Design

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: React Icons
- **Animations**: Framer Motion
- **Deployment**: Ready for Vercel/Netlify

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd selase-it-solutions
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
selase-it-solutions/
  app/                    # Next.js app directory
    globals.css          # Global styles
    layout.tsx           # Root layout
    page.tsx             # Home page
    about/               # About page
    services/            # Services page
    pricing/             # Pricing page
    portfolio/           # Portfolio page
    contact/             # Contact page
  components/            # Reusable components
    Button.tsx          # Button component
    Card.tsx            # Card component
    Footer.tsx          # Footer component
    Navbar.tsx          # Navigation bar
    TestimonialCard.tsx # Testimonial card
    ThemeProvider.tsx   # Theme context
  public/               # Static assets
    images/             # Image assets
  styles/              # Additional styles
```

## Configuration

### Environment Variables

Create a `.env.local` file for environment-specific variables:

```env
NEXT_PUBLIC_CONTACT_EMAIL=info@selaseitsolutions.com
NEXT_PUBLIC_WHATSAPP_NUMBER=233501234567
NEXT_PUBLIC_COMPANY_PHONE=+233 50 123 4567
```

### Tailwind CSS Configuration

The project uses a custom Tailwind configuration with:

- Custom color palette (Primary Blue, Gold)
- Custom fonts (Playfair Display, DM Sans)
- Dark mode support
- Custom animations

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify

1. Build the project: `npm run build`
2. Upload the `.next` folder to Netlify
3. Configure build settings

### Traditional Hosting

1. Build the project: `npm run build`
2. Upload the build files to your hosting provider
3. Configure server to serve static files

## Customization

### Brand Colors

Update the color scheme in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: { /* your primary colors */ },
      gold: { /* your gold colors */ }
    }
  }
}
```

### Content

Update the content in the respective page components:

- Home page: `app/page.tsx`
- About page: `app/about/page.tsx`
- Services page: `app/services/page.tsx`
- etc.

### Contact Information

Update contact details in:

- `components/Footer.tsx`
- `app/contact/page.tsx`
- Environment variables

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please contact:

- Email: info@selaseitsolutions.com
- Phone: +233 50 123 4567
- WhatsApp: +233 50 123 4567

---

**Built with love for Selase I.T. Solutions**
