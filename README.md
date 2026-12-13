# Creative Portfolio

A responsive, modern Creative Portfolio web application built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, and **EmailJS**.

## Features

- **Clean Dark Visual Identity**: Built around a `#11111b` / `#a78bfa` palette with `Space Grotesk` and `DM Sans` typography, subtle orbit animations, and smooth section reveal transitions.
- **Interactive Project Showcase**: Featured project cards with visual previews, automatic image-fallback handling, and an interactive case-study modal that connects directly to the contact form.
- **Functional Contact Form (EmailJS)**:
  - Name, email, subject, and message fields with client-side validation.
  - Loading states, clear success/error feedback, and duplicate-submission protection.
  - Graceful unconfigured state that informs visitors to use the displayed contact method without faking email delivery.
- **Responsive Design**: Tailored layouts across desktop, tablet, and mobile viewports with an accessible mobile navigation drawer.
- **Production-Ready**: Configured with `vercel.json` for zero-config Vercel SPA deployment.

## Project Structure

```text
creative-portfolio/
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── campusfix.jpg
│       ├── crm.jpg
│       ├── hero.jpg
│       └── nexus.jpg
├── src/
│   ├── components/
│   ├── data/
│   ├── services/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vercel.json
```

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Fill in your EmailJS credentials in `.env` (see below).
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## EmailJS Setup

1. Create an account at [EmailJS](https://www.emailjs.com/).
2. Connect an email service under **Email Services** and copy the **Service ID**.
3. Create an email template under **Email Templates** that uses:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{reply_to}}`
   - `{{subject}}`
   - `{{message}}`
4. Copy the **Template ID** and your **Public Key** (from **Account -> General**).
5. Add these values to `.env` locally and to your **Vercel Project Settings -> Environment Variables**:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

Optional environment variables:
- `VITE_CONTACT_EMAIL`: Direct contact email shown in the Contact section and used by the `mailto:` fallback.
- `VITE_GITHUB_URL` / `VITE_LINKEDIN_URL`: Optional external profile URLs (only rendered when set).
- `VITE_RESUME_URL`: Optional URL or `/public` path to an actual resume PDF.

## Vercel Deployment

1. Push the repository to GitHub (ensure `.env` is ignored and never committed).
2. Import the repository into [Vercel](https://vercel.com/).
3. Framework preset is automatically detected as **Vite** (`npm run build` -> `dist`).
4. Add your `VITE_*` environment variables in Vercel Project Settings.
5. Deploy!
