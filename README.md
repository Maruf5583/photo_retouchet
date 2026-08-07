# Photo Retouchet Website

## Project Overview

`Photo Retouchet` is a frontend photo-retouching service website built with **React** and **Vite**, styled entirely with **raw CSS** (no CSS framework). It includes a landing page with a live before/after image comparison slider, a services showcase with dynamic detail pages, an interactive price calculator, a blog section, a portfolio, and static authentication pages.

## Technologies Used

- React
- Vite
- Raw CSS (custom, hand-written — no Tailwind/Bootstrap)
- React Router (`react-router-dom`)
- `react-compare-slider` for before/after image comparison

## Key Features

- Landing page hero with services carousel and "Why Choose Us" / "Perfect for Everyone" sections
- Interactive before/after image comparison slider
- Services page with dynamic routing (`/services/:id`) for individual service details
- Interactive price calculator to estimate editing cost based on service, turnaround time, and photo count
- Blog listing page with dynamic blog detail routing (`/blog/:id`)
- Portfolio showcase page
- FAQ accordion section
- Testimonials section
- Contact page with a form (UI only, no backend connected yet)
- Static login and register pages (UI only, not connected to a real authentication system)
- Privacy policy page
- Separate layouts: main layout (with navbar & footer) and auth layout (without navbar & footer)



## How to Run

Clone the repository:

```
git clone https://github.com/Maruf5583/Photo_Retuch.git
```

Navigate to the project folder:

```
cd Photo_Retuch/photo_retouchet
```

Install dependencies:

```
npm install
```

Start development server:

```
npm run dev
```

Build for production:

```
npm run build
```

Preview the production build:

```
npm run preview
```

## Notes

This project is currently a **frontend-only** implementation — all data (services, blogs, etc.) comes from static files inside `src/Data/`, and the login/register/contact forms are UI only with no backend connected. A real backend/API can be integrated later to handle authentication, contact form submissions, and dynamic content.
