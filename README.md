# 🏢 Office Management System (OMS) | Enterprise Dashboard

A premium, production-ready **Office Management Software** frontend built with **Next.js 14+**, **Tailwind CSS**, and **Framer Motion**. Designed to match enterprise-grade platforms like Odoo, Zoho Workplace, and Microsoft 365.

## ✨ Features

### 🎯 Core Pages & Functionality

- **Dashboard** - Real-time KPI cards, interactive charts, activity feed, AI insights
- **Employee Management** - Advanced employee profiles, search, filtering, status indicators
- **Task Management** - Drag-and-drop Kanban board, real-time task updates, progress tracking
- **Document Management** - File upload with progress, grid/list toggle, preview modal
- **Messaging System** - Real-time chat UI, typing animations, conversation list
- **Settings & Admin Panel** - Role-based access UI, notifications, security settings

### 🎨 UI/UX Excellence

- **Glassmorphism Design** - Soft blur effects, subtle gradients, depth
- **Smooth Animations** - 60fps page transitions, hover effects, micro-interactions
- **Responsive Layout** - Desktop-first design, mobile adaptive
- **Accessibility** - WCAG considerations, keyboard navigation, semantic HTML
- **Real-time Search** - Instant filtering across all modules
- **Animated Sidebar** - Collapsible navigation with smooth transitions

### ⚡ Performance

- **Code Splitting** - Automatic route-based splitting
- **Lazy Loading** - Components and images load on demand
- **Optimized Rendering** - Memoization, layout animations
- **Smooth 60fps** - Hardware-accelerated animations

## 🛠 Tech Stack

```
Frontend:
- Next.js 14+ (App Router)
- React 19+
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Zustand (State Management)
- TanStack Query (Data Fetching)
- Recharts (Charts & Visualization)
- Lucide React (Icons)

Development:
- ESLint
- PostCSS
- Responsive Design
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home redirect
│   ├── dashboard/              # Dashboard page
│   ├── employees/              # Employee management
│   ├── tasks/                  # Task/Kanban board
│   ├── documents/              # Document management
│   ├── messages/               # Messaging system
│   ├── settings/               # Admin settings
│   └── globals.css             # Global styles
│
├── components/
│   ├── ui/                     # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx            # Card & Badge
│   │   ├── Avatar.tsx          # Avatar & Loader
│   │   ├── Input.tsx
│   │   └── index.ts
│   ├── layout/                 # Layout components
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── MainLayout.tsx
│   └── dashboard/              # Dashboard components
│       ├── KPICard.tsx
│       └── ActivityFeed.tsx
│
├── lib/
│   └── mock-data.ts            # Demo data
│
├── hooks/                       # Custom React hooks
├── store/                       # Zustand stores
├── types/                       # TypeScript types
├── utils/                       # Utility functions
└── constants/                   # App constants

```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Navigate to project
cd office-management-system

# Install dependencies
npm install

# Run development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

## 🎮 Key Components & Usage

### Button Component

```tsx
import { Button } from '@/components/ui';

<Button variant="primary" size="md" isLoading={false}>
  Click Me
</Button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'ghost' | 'danger'
- `size`: 'sm' | 'md' | 'lg'
- `isLoading`: boolean

### Card Component

```tsx
import { Card } from '@/components/ui';

<Card hover="lift" padding="md" animated={true}>
  {/* Content */}
</Card>
```

### Avatar Component

```tsx
import { Avatar } from '@/components/ui';

<Avatar 
  src="..." 
  size="md"
  status="online"
/>
```

## 🔧 Customization

### Add a New Page

1. Create `src/app/new-page/page.tsx`
2. Import `MainLayout`
3. Add route to `SIDEBAR_ITEMS`

### Modify Theme

Edit `src/app/globals.css` for custom animations and styles.

## 📊 Mock Data

All demo data is in `src/lib/mock-data.ts`. Replace with real API calls.

## 🌐 API Integration

```tsx
import { useQuery } from '@tanstack/react-query';

const { data } = useQuery({
  queryKey: ['employees'],
  queryFn: () => fetch('/api/employees').then(r => r.json()),
});
```

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
- Touch-friendly interactions
- Optimized for all device sizes

## 🔐 Security

- Sanitize user inputs
- Implement authentication/authorization
- Use HTTPS in production
- Regular security updates

## 📝 License

MIT License - Free for personal and commercial use

---

**Built with ❤️ for enterprise teams | Next.js • React • Tailwind • Framer Motion**


## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
