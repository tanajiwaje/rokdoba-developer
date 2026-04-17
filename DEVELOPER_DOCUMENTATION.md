# Rokdoba Website — Developer Guide

## Project Overview
Rokdoba is a React + Vite landing page for a construction rental and supply business. It uses:

- React 19
- Vite 6
- Tailwind CSS 4 via `@tailwindcss/vite`
- TypeScript
- `motion` for animation
- `lucide-react` for icons
- Custom translation support for Marathi and English

## Directory structure

```
Rokdoba/
├─ index.html
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
├─ README.md
├─ USER_DOCUMENTATION.md
├─ DEVELOPER_DOCUMENTATION.md
└─ src/
   ├─ main.tsx
   ├─ App.tsx
   ├─ index.css
   ├─ LanguageContext.tsx
   ├─ translations.ts
   └─ components/
      ├─ Navbar.tsx
      ├─ Hero.tsx
      ├─ Services.tsx
      ├─ About.tsx
      ├─ Gallery.tsx
      ├─ Contact.tsx
      ├─ Footer.tsx
      └─ FloatingActions.tsx
```

## How to set up locally

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```
- Opens Vite on `http://localhost:3000`
- Uses `--port=3000 --host=0.0.0.0`

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

### Static type check
```bash
npm run lint
```

## Vite configuration
File: `vite.config.ts`

- Uses `@vitejs/plugin-react` for React support.
- Uses `@tailwindcss/vite` for Tailwind CSS processing.
- Defines `process.env.GEMINI_API_KEY` from environment variables.
- Resolves alias `@` to project root.

## TypeScript configuration
File: `tsconfig.json`

- `jsx` is set to `react-jsx`.
- `allowJs` is enabled.
- `moduleResolution` is `bundler`.
- `skipLibCheck` is enabled.
- No emit is enabled for type checking only.

## Styling
File: `src/index.css`

- Imports Tailwind CSS.
- Defines a custom theme with colors and shadows.
- Enables smooth scroll behavior.
- Adds utility classes: `.bg-sleek-gradient`, `.glass-navbar`, `.btn-transition`.

## App entry points

### `src/main.tsx`
- Renders `<App />` inside `LanguageProvider`.
- Mounts the React app to `document.getElementById('root')`.

### `src/App.tsx`
- Composes the page layout:
  - `Navbar`
  - `Hero`
  - `Services`
  - `About`
  - `Gallery`
  - `Contact`
  - `Footer`
  - `FloatingActions`

## Localization

### `src/translations.ts`
- Contains Marathi (`mr`) and English (`en`) text.
- Text is grouped by page section: `nav`, `hero`, `services`, `about`, `gallery`, `contact`, `footer`.

### `src/LanguageContext.tsx`
- Provides `language`, `setLanguage`, and `t` translation object via React context.
- Default language is `mr`.
- Components consume translation values with `useLanguage()`.

## Component responsibilities

### `Navbar.tsx`
- Shows logo, navigation links, language button, and phone number.
- Contains a mobile menu with hamburger toggle.
- Uses `AnimatePresence` + `motion` for menu animation.
- Mobile links close the menu when clicked.

### `Hero.tsx`
- Displays the landing hero text, call-to-action buttons, and location badge.
- Uses animated entrance transitions.
- Loads the hero image from an online URL.
- The button group can be hidden on mobile as needed.

### `Services.tsx`
- Renders service cards with images and text.
- Uses motion animations for card entrance.
- Images are loaded from online URLs.

### `About.tsx`
- Renders the business overview and benefits list.
- Includes a supporting image with animation.

### `Gallery.tsx`
- Renders a grid of gallery photos.
- Uses animated cards with image hover behavior.

### `Contact.tsx`
- Displays contact details with owner name, address, phone, and WhatsApp.
- Includes a visual background image.

### `Footer.tsx`
- Renders footer contact tags and information.

### `FloatingActions.tsx`
- Provides floating action buttons or links.
- Typically used for quick actions such as WhatsApp or phone contact.

## Important implementation details

### Section scrolling
- Anchor IDs are defined on sections: `home`, `services`, `about`, `gallery`, `contact`.
- Mobile scroll offset is applied with `scroll-mt-[72px]` so fixed header does not hide content.

### Image replacement
- Images are loaded using fixed online URLs.
- To update images, change the `src` values in `Hero.tsx`, `Services.tsx`, `About.tsx`, `Gallery.tsx`, and `Contact.tsx`.

### Mobile-only hiding
- Mobile-specific layout rules use Tailwind responsive classes like `hidden md:flex`.
- Example: hide the hero CTA button group on small screens by using `hidden md:flex`.

## How to extend the project

### Add a new translation
1. Update `src/translations.ts` with the new text in both language objects.
2. Consume the new translation value in the component using `const { t } = useLanguage();`.

### Add a new section
1. Create a new component in `src/components/`.
2. Add a new `section` with a unique `id`.
3. Add a new nav link in `Navbar.tsx` with `href="#your-section"`.

### Update styles
- Use Tailwind utility classes directly in JSX.
- Add new custom classes inside `src/index.css` under `@layer base` or at the bottom.

### Add a new dependency
1. Install via `npm install <package>`.
2. Import and use in the appropriate component.
3. Run `npm run lint` to ensure type compatibility.

## Troubleshooting

### Development server does not start
- Verify Node.js is installed.
- Run `npm install` again.
- Check that `vite` is installed in `node_modules`.

### Broken JSX / type errors
- Run `npm run lint` for TypeScript diagnostics.
- Ensure all `.tsx` files import React-specific hooks and components properly.

### Images not loading
- Confirm the external URLs are accessible.
- Replace images with other public URLs if blocked.

## Notes
- The project is currently a static marketing page, not a full backend app.
- `express` and `dotenv` are present in `package.json`, but there is no server-side code in the `src` app.
- The Vite config exposes `process.env.GEMINI_API_KEY` if future AI integration is added.
