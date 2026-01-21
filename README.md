# CodeCraft - Software Engineering Website

React landing page built with Tailwind CSS and Vite. Clean design, smooth animations, fully responsive.

## Features

- Hero section with background image and company logos
- Services grid with reusable cards
- Why Choose Us section with stats and animated marquee
- Testimonials carousel - click play button to watch videos in a modal
- Contact form with validation (name accepts letters only, email validation)
- Responsive across all devices
- Smooth hover effects and transitions

## Setup

### Prerequisites

You'll need Node.js installed. Check if you have it:
```bash
node --version
npm --version
```

If not, download from [nodejs.org](https://nodejs.org/)

### Installation

1. Clone or download the project
2. Open terminal in the project folder
3. Install dependencies:
```bash
npm install
```

4. Start the dev server:
```bash
npm run dev
```

5. Open `http://localhost:5173/` in your browser

That's it! The site should be running. Edit files in `src/` and changes will hot-reload.

### Build for Production

When you're ready to deploy:
```bash
npm run build
```

This creates a `dist/` folder with optimized files. You can preview it with:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/        # React components
├── data/             # Data files (services, testimonials)
├── pages/            # Page components
└── index.css         # Global styles

public/
├── Images/           # Company logos, hero bg, testimonial images
└── Videos/           # Testimonial videos
```

## Customization

### Colors

Edit `tailwind.config.js` to change the primary color (currently amber).

### Adding Services

Edit `src/data/servicesData.js` and add your service object.

### Adding Testimonials

Edit `src/data/testimonialsData.js`. For videos, add the file to `public/Videos/` and reference it like `/Videos/filename.mp4`. YouTube URLs work too.

### Company Logos

Add logo images to `public/Images/` and update the `clientLogos` array in `Hero.jsx`.

## Form Validation

- Name: letters and spaces only
- Email: must be valid format
- Phone: optional, 10-15 digits
- Message: required, min 10 characters

## Video Modal

Testimonials with `hasVideo: true` show a play button. Click it to open a modal that plays the video. Supports local `.mp4` files or YouTube URLs.

## Deployment

Easiest way is Vercel:
1. Push to GitHub
2. Import repo on Vercel
3. Deploy

It auto-detects Vite, so no config needed. The `dist/` folder from `npm run build` works on any static host too.

## Notes

- Images go in `public/Images/`
- Videos go in `public/Videos/`
- PostCSS is handled automatically by Tailwind (no config needed)
- All components use React hooks
- Data is in separate files for easy updates
