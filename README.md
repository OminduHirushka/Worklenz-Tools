# WorkLenz Tools - Kanban Board Landing Page

A modern, responsive landing page for WorkLenz Kanban board features built with Next.js 15, TypeScript, and React-i18next.

## 🚀 Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Internationalization**: Support for 6 languages (EN, ES, PT, DE, ALB, ZH)
- **Modern UI**: Built with Tailwind CSS and custom animations
- **Performance Optimized**: Next.js 15 with App Router and TypeScript
- **SEO Ready**: Built-in sitemap, robots.txt, and meta tags
- **Accessible**: WCAG compliant components and navigation

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Internationalization**: React-i18next
- **Animations**: Custom CSS animations with Tailwind
- **Icons**: Heroicons and custom SVG

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Main landing page
│   ├── layout.tsx         # Root layout
│   ├── loading.tsx        # Loading component
│   ├── not-found.tsx      # 404 page
│   ├── robots.ts          # SEO robots configuration
│   └── sitemap.ts         # SEO sitemap generation
├── components/             # Reusable React components
│   └── I18nProvider.tsx   # Internationalization provider
├── hooks/                  # Custom React hooks
│   └── useLanguage.ts     # Language management hook
├── locales/               # Translation files
│   ├── en/common.json     # English translations
│   ├── es/common.json     # Spanish translations
│   ├── pt/common.json     # Portuguese translations
│   ├── de/common.json     # German translations
│   ├── alb/common.json    # Albanian translations
│   └── zh/common.json     # Chinese translations
└── i18n.ts               # i18next configuration
```

## 🚀 Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Run development server**:

   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📋 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run type-check` - Check TypeScript types

## 🌍 Internationalization

The project supports 6 languages:

- **English (EN)** - Default language
- **Spanish (ES)** - Spanish translations
- **Portuguese (PT)** - Portuguese translations
- **German (DE)** - German translations
- **Albanian (ALB)** - Albanian translations
- **Chinese (ZH)** - Chinese translations

Language detection is automatic based on:

1. User's localStorage preference
2. Browser language settings
3. Default fallback to English

## 🎨 Customization

### Colors

Primary colors are defined in `tailwind.config.js`:

- Primary: Blue variations
- Secondary: Purple variations
- Success: Green variations

### Animations

Custom animations include:

- Fade in effects
- Slide up transitions
- Floating animations

### Translations

Add new languages by:

1. Creating a new folder in `src/locales/`
2. Adding `common.json` with translations
3. Updating `src/i18n.ts` configuration
4. Adding language mapping in `useLanguage.ts`

## 📦 Dependencies

### Core Dependencies

- `next` - React framework
- `react` & `react-dom` - React library
- `i18next` & `react-i18next` - Internationalization
- `i18next-browser-languagedetector` - Browser language detection

### Dev Dependencies

- `typescript` - Type safety
- `tailwindcss` - Styling framework
- `eslint` - Code linting
- `autoprefixer` & `postcss` - CSS processing

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically on push

### Other Platforms

1. Run `npm run build`
2. Deploy the generated files from `.next/` folder

## 📄 License

This project is private and proprietary to WorkLenz.

## 🤝 Contributing

1. Follow TypeScript best practices
2. Use ESLint and Prettier for code formatting
3. Add translations for new features
4. Test responsive design on multiple devices
5. Ensure accessibility compliance

---

Built with ❤️ for WorkLenz by the development team.
