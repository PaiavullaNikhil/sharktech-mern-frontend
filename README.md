# CodeCraft - Software Engineering Website

A modern, responsive React landing page built with React 19, Tailwind CSS v4, and Vite. Features smooth animations, video testimonials, and a fully validated contact form.

## Tech Stack

- **React 19** - UI library
- **Tailwind CSS v4** - Styling with Vite plugin

## Features

- **Hero Section** - Background image, company logos, and call-to-action buttons
- **Services Grid** - Reusable service cards with icons and features
- **Why Choose Us** - Stats card, animated marquee, and partner badges
- **Testimonials Carousel** - Client reviews with video modal support
- **Contact Form** - Full validation (name, email, phone, message)
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Smooth Animations** - Hover effects, transitions, and marquee animations

## Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sharktech-mern-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open `http://localhost:5173/` in your browser

### Build for Production

```bash
npm run build
```

This creates an optimized `dist/` folder. Preview it with:
```bash
npm run preview
```

## Project Structure

```
sharktech-mern-frontend/
├── public/
│   ├── Images/
│   │   ├── Hero.webp                    # Hero section background
│   │   ├── Microsoft_logo.png           # Company logos
│   │   ├── google-logo.webp
│   │   ├── Amazon_logo.webp
│   │   ├── meta-logojpg.jpg
│   │   ├── Netflix-Logo.png
│   │   ├── Spotify-Logo_RGB_Green.png
│   │   ├── id1.jpg                       # Testimonial images
│   │   ├── id2.jpg
│   │   ├── id3.jpg
│   │   ├── id4.jpg
│   │   └── id5.jpg
│   ├── Videos/
│   │   └── Dummy Video For Website.mp4  # Testimonial videos
│   └── icon.svg                          # Favicon
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx                   # Sticky navigation bar
│   │   ├── Hero.jsx                     # Hero section with CTA
│   │   ├── Services.jsx                 # Services section wrapper
│   │   ├── ServiceCard.jsx              # Reusable service card
│   │   ├── WhyChooseUs.jsx              # Stats, marquee, badges
│   │   ├── Testimonials.jsx             # Carousel with video modal
│   │   ├── ContactForm.jsx              # Contact form with validation
│   │   └── Footer.jsx                   # Footer component
│   │
│   ├── data/
│   │   ├── servicesData.js              # Services data array
│   │   └── testimonialsData.js          # Testimonials data array
│   │
│   ├── pages/
│   │   └── Home.jsx                     # Main landing page
│   │
│   ├── App.jsx                           # Root component
│   ├── main.jsx                          # Entry point
│   └── index.css                         # Global styles & Tailwind imports
│
├── index.html                            # HTML template
├── vite.config.js                        # Vite configuration
├── package.json                          # Dependencies & scripts
└── README.md                             # This file
```

## Customization

### Colors

Edit `src/index.css` and modify the `@theme` block or button classes:
```css
@theme {
  --font-family-display: 'Your Font', sans-serif;
  --font-family-sans: 'Your Font', sans-serif;
}
```

Primary color (amber) is defined in `.btn-primary` class. Change `bg-amber-500` to your preferred color.

### Adding Services

Edit `src/data/servicesData.js`:
```javascript
{
  id: 'unique-id',
  title: 'Service Name',
  description: 'Service description',
  icon: <SVGComponent />,
  features: ['Feature 1', 'Feature 2']
}
```

### Adding Testimonials

Edit `src/data/testimonialsData.js`:
```javascript
{
  id: 1,
  name: 'Client Name',
  role: 'CEO, Company',
  image: '/Images/id1.jpg',
  review: 'Testimonial text...',
  hasVideo: true,
  videoUrl: '/Videos/video.mp4'  // or YouTube URL
}
```

### Company Logos

Add logo images to `public/Images/` and update the `clientLogos` array in `src/components/Hero.jsx`:
```javascript
{
  name: 'Company Name',
  src: '/Images/logo.png'
}
```

## Form Validation

- **Name**: Letters and spaces only (real-time filtering)
- **Email**: Strict format validation
- **Phone**: Optional, 10-15 digits
- **Message**: Required, minimum 10 characters

## Video Modal

Testimonials with `hasVideo: true` display a play button. Clicking it opens a modal that supports:
- Local video files (`.mp4` in `public/Videos/`)
- YouTube URLs (automatically converted to embed format)

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository on [Vercel](https://vercel.com)
3. Deploy (auto-detects Vite configuration)

## Notes

- Images should be placed in `public/Images/`
- Videos should be placed in `public/Videos/`
- Tailwind CSS v4 uses the Vite plugin (no separate config files needed)
- All components use functional components with React hooks
- Data is separated into `src/data/` for easy content management
