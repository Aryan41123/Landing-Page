# Accredian Enterprise Landing Page Clone

This project is a partial clone of the Accredian Enterprise landing page built with Next.js (App Router).

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS, class-variance-authority, clsx, tailwind-merge
- **Components:** React functional components
- **State & Hooks:** React Hooks (useState, useEffect)
- **Form Validation:** React Hook Form, Zod
- **Icons:** Lucide React
- **Animations:** Framer Motion

## Project Approach
- **Component-Driven:** Broken down the UI into logical, reusable components (Buttons, Cards, Inputs, Accordions).
- **Section-Based Architecture:** The main page is composed of distinct sections (Hero, Benefits, Programs, CTA) making the code highly readable and maintainable.
- **Mock API Integration:** Next.js Route Handlers (`app/api/...`) simulate backend data fetching for Programs, FAQs, Testimonials, and Lead Capture.
- **Responsive Design:** Utilized Tailwind's utility classes to ensure a seamless experience across mobile, tablet, and desktop viewports.
- **Modern Aesthetics:** Implemented smooth scrolling, micro-animations, glassmorphism (navbar), and premium color palettes inspired by enterprise SaaS design.

## Setup Instructions

1. **Install Dependencies**
   Ensure you have `pnpm` installed. Run the following command in the project root:
   ```bash
   pnpm install
   ```

2. **Run the Development Server**
   ```bash
   pnpm run dev
   ```

3. **Open the Application**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## AI Usage

AI tools used:
- ChatGPT

How AI helped:
- Planned the project structure and reusable components.
- Suggested Tailwind CSS layouts and responsive design approaches.
- Assisted in creating Next.js API routes with mock data.
- Helped draft the README and improve code organization.

Manual work:
- Implemented and customized all components.
- Refined the responsive layout and spacing.
- Improved code readability and component reusability.
- Tested the application across different screen sizes.
- Debugged and fixed issues during development.

## Future Improvements
- **Database Integration:** Connect the `/api/lead` route to a real CRM (e.g., Salesforce, HubSpot) or database (PostgreSQL/Prisma).
- **Authentication:** Add NextAuth.js for a portal area if users need to log in to view enterprise progress.
- **Headless CMS:** Integrate Sanity or Contentful to allow marketing teams to update FAQs, Programs, and Testimonials without code deployments.
- **Advanced Analytics:** Implement tracking for form submissions, scroll depth, and video engagement.
