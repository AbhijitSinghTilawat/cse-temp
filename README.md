# CSE Department Website Template

A modern, responsive, and scalable Computer Science & Engineering Department website built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**.

This project serves as a **template** for an academic department website. Most of the content, images, and data are placeholders and should be replaced with actual department information.

---

# Tech Stack

- Next.js 14 (App Router)
- React
- TypeScript
- Tailwind CSS
- PostCSS

---

# Prerequisites

Before running the project, install:

- Node.js (v18 or later recommended)
- npm (comes with Node.js)

Check your installation:

```bash
node -v
npm -v
```

If these commands don't work, download Node.js from:

https://nodejs.org

---

# Project Setup

## 1. Clone the Repository

```bash
git clone <repository-url>
```

or download and extract the ZIP.

Navigate into the project folder:

```bash
cd cse-redesign
```

---

## 2. Install Dependencies

Run:

```bash
npm install
```

This installs all required packages listed in `package.json`.

---

## 3. Start the Development Server

Run:

```bash
npm run dev
```

You should see something similar to:

```
▲ Next.js

Local: http://localhost:3000
```

Open your browser and visit:

```
http://localhost:3000
```

---

# Build for Production

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

---

# Folder Structure

```
cse-redesign
│
├── app/                 # Next.js App Router pages
├── components/          # Reusable UI components
├── lib/                 # Placeholder data and helper functions
├── public/              # Images and static assets
├── types/               # TypeScript interfaces
├── tailwind.config.js
├── next.config.js
├── package.json
└── README.md
```

---

# Where to Replace Placeholder Content

The website is intentionally built using placeholder content.

Replace the following:

## Faculty

Search for:

```
Dr. Faculty Name
```

Replace with actual faculty information.

---

## Students

Replace all placeholder student names with actual data.

---

## Research

Replace:

- Research titles
- Research descriptions
- Research areas

---

## News

Replace all placeholder news cards with actual department news.

---

## Events

Replace sample events with department events.

---

## Statistics

Update:

- Faculty count
- Student count
- Publications
- Labs
- Research grants

---

# Images

Placeholder images are used throughout the website.

Search for:

```tsx
<PlaceholderImage
```

Replace with:

```tsx
<Image
```

or

```tsx
<img />
```

using actual department images.

Recommended image folders:

```
public/images/

faculty/
students/
research/
campus/
events/
logos/
```

---

# Navigation

Navigation is located inside the Navbar component.

Update menu items according to your department structure.

Example:

- Home
- About
- Faculty
- Students
- Research
- Academics
- Admissions
- Contact

---

# Theme

Colors are configured in:

```
tailwind.config.js
```

Global styles are located in:

```
app/globals.css
```

---

# Typography

Fonts are configured in:

```
app/layout.tsx
```

Current fonts:

- Playfair Display
- Inter

These can be replaced with any Google Font.

---

# Placeholder Data

Most placeholder content is stored inside:

```
lib/placeholders.ts
```

You can replace this with:

- API calls
- CMS data
- JSON files
- Database queries

---

# Adding New Pages

Create a new folder inside the `app` directory.

Example:

```
app/alumni/page.tsx
```

Next.js automatically creates the route:

```
/alumni
```

---

# Development Commands

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Create production build

```bash
npm run build
```

Run production server

```bash
npm start
```

Lint project

```bash
npm run lint
```

---

# Common Issues

## Port 3000 already in use

Run:

```bash
npm run dev -- -p 3001
```

Then open:

```
http://localhost:3001
```

---

## Missing Node.js

Install Node.js:

https://nodejs.org

---

## Missing Packages

Run:

```bash
npm install
```

---

## Delete Dependencies and Reinstall

Windows:

```powershell
rmdir /s /q node_modules
del package-lock.json
npm install
```

Mac/Linux:

```bash
rm -rf node_modules package-lock.json
npm install
```

---

# Customization Checklist

Replace:

- Department Logo
- Hero Content
- Faculty Information
- Student Information
- Research Areas
- Publications
- News
- Events
- Contact Details
- Images
- Social Links

---

# Deployment

This project can be deployed on:

- Vercel (Recommended)
- Netlify
- AWS
- DigitalOcean
- Railway
- Render

For Vercel:

```bash
npm install -g vercel
vercel
```

Or connect the GitHub repository directly to Vercel.

---

# Browser Support

- Chrome
- Firefox
- Edge
- Safari

---

# License

This project is intended as a reusable academic website template.

Customize and extend it according to your department's requirements.

---

# Author

Created as a modern Computer Science Department website template using Next.js, React, TypeScript, and Tailwind CSS.
