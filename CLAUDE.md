# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Deyoof Eleraq (ضيوف العراق) - A hotel and travel booking web application built with Next.js 16, React 19, and TypeScript. The app supports Arabic (RTL) and English (LTR) with full internationalization.

## Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Run production server
npm run lint     # Run ESLint
```

## Architecture

### Internationalization (next-intl)

- **Locales**: Arabic (`ar`, default) and English (`en`)
- **Routing**: Dynamic `[locale]` segment in `/app/[locale]/`
- **Translations**: `/messages/ar.json` and `/messages/en.json`
- **RTL/LTR**: Determined by `locale === "ar" ? "rtl" : "ltr"` in root layout
- **Key files**: `navigation.ts` (routing helpers), `i18n/routing.ts` (locale config), `proxy.ts` (middleware)

### State Management

- **Cart**: Context API in `/components/cart/cart-context.tsx` - use `useCart()` hook
- **Forms**: react-hook-form with Zod validation throughout auth and booking flows

### UI Components

- **shadcn/ui**: All base components in `/components/ui/` (Button, Dialog, Form, Input, Table, etc.)
- **Styling**: Tailwind CSS 4 with OKLCh colors and CSS variables
- **Class merging**: Use `cn()` from `lib/utils.ts` for conditional classes

### Route Groups

- `/app/[locale]/` - Public pages (home, search, hotel details)
- `/app/[locale]/(acc)/` - Account pages (my-profile, my-bookings, my-balance)
- `/app/[locale]/hotel/[id]/booking/` - Booking flow

### Component Organization

- `/components/auth/` - Login, register, OTP, password reset forms
- `/components/booking/` - Booking dialog, summary, contact info
- `/components/hotel/` - Hotel info, room components
- `/components/search-results/` - Hotel cards, filters, price slider
- `/components/home/` - Homepage sections (hero, offers, destinations)
- `/components/my-bookings/` and `/components/my-balance/` - TanStack Table implementations

## Key Patterns

### Adding New Pages

Create in `/app/[locale]/your-page/page.tsx`. Use `useTranslations('namespace')` for i18n text. Add translations to both `ar.json` and `en.json`.

### Client vs Server Components

Interactive components need `"use client"` directive. Layout components and data-fetching pages can remain server components.

### Forms

All forms follow this pattern:
```tsx
const form = useForm<FormType>({
  resolver: zodResolver(formSchema),
  defaultValues: {...}
});
```

### Navigation

Use helpers from `navigation.ts`:
```tsx
import { Link, useRouter, usePathname } from "@/navigation";
```
