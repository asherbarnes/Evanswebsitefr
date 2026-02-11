# Premium Lawn Care Website

A modern, professional lawn mowing and lawn care business website built with Next.js and Tailwind CSS.

## Features

- **Hero Section** with compelling headline and call-to-action
- **Lawn Mowing Services** showcase
- **Why Choose Us** section with trust signals
- **Service Area** display
- **Customer Testimonials**
- **Contact Form** with validation
- **Footer** with contact information and business hours
- Fully responsive, mobile-first design
- SEO-optimized structure

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Homepage
│   └── globals.css      # Global styles
├── components/
│   ├── Hero.tsx         # Hero section
│   ├── LawnMowingSection.tsx
│   ├── WhyChooseUs.tsx
│   ├── ServiceArea.tsx
│   ├── Testimonials.tsx
│   ├── ContactForm.tsx
│   ├── CTASection.tsx
│   └── Footer.tsx
└── ...
```

## Customization

- Update business information in `components/Footer.tsx`
- Modify service areas in `components/ServiceArea.tsx`
- Adjust testimonials in `components/Testimonials.tsx`
- Customize colors in `tailwind.config.js`

## Build for Production

```bash
npm run build
npm start
```
