# Multi-Language Learning Platform

This is a [Next.js](https://nextjs.org) application built with:

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Shadcn/ui Components**
- **Zustand** for state management
- **React Hook Form** with Zod validation
- **Axios** for API communication

## 📁 Project Structure

```
frontend/
├── public/                          # Static assets
│   ├── file.svg
│   ├── globe.svg
│   └── ...
├── src/
│   ├── app/                         # Next.js App Router
│   │   ├── (admin)/                 # Admin routes (protected)
│   │   │   ├── layout.tsx          # Admin layout with sidebar
│   │   │   └── admin/              # Admin pages
│   │   │       ├── dashboard/      # Dashboard
│   │   │       ├── pages/          # Pages management
│   │   │       ├── enquiries/      # Enquiries management
│   │   │       └── elearning/      # eLearning management
│   │   ├── (auth)/                 # Auth routes (public)
│   │   │   ├── layout.tsx          # Auth layout
│   │   │   ├── login/              # Login page
│   │   │   ├── register/           # Register page
│   │   │   └── forgot-password/    # Forgot password page
│   │   ├── (user)/                 # User routes (protected)
│   │   │   ├── layout.tsx          # User layout
│   │   │   └── student/            # Student pages
│   │   │       └── elearning/      # Student eLearning
│   │   ├── forbidden/              # 403 Forbidden page
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Landing page
│   │   └── globals.css             # Global styles
│   ├── components/                  # React components
│   │   ├── admin/                  # Admin-specific components
│   │   │   ├── AdminSidebar.tsx    # Collapsible sidebar
│   │   │   └── AdminTopbar.tsx     # Top navigation
│   │   ├── auth/                   # Auth components
│   │   │   ├── LoginForm.tsx       # Login form with validation
│   │   │   ├── RegisterForm.tsx    # Register form
│   │   │   └── ForgotPasswordForm.tsx # Forgot password form
│   │   └── ui/                     # UI components (Shadcn)
│   │       ├── button.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── dropdown-menu.tsx
│   │       └── ...
│   ├── hooks/                       # Custom React hooks
│   │   ├── use-mobile.ts           # Mobile detection hook
│   │   └── useDebounceEffect.ts    # Debounce effect hook
│   ├── lib/                         # Utilities and services
│   │   ├── context/                # React contexts
│   │   │   └── auth-context.tsx    # Authentication context
│   │   ├── http/                   # HTTP client
│   │   │   ├── http-client.ts      # Axios wrapper with interceptors
│   │   │   └── types.ts            # API response types
│   │   ├── schemas/                # Zod validation schemas
│   │   │   └── auth.schema.ts      # Auth form schemas
│   │   ├── services/               # API services
│   │   │   ├── auth.service.ts     # Authentication service
│   │   │   └── file.service.ts     # File management service
│   │   └── utils.ts                # Utility functions
│   ├── store/                       # Zustand stores
│   │   └── auth-store.ts           # Auth state management
│   └── middleware.ts                # Next.js middleware (auth)
├── .env.local.example               # Environment variables template
├── components.json                  # Shadcn/ui configuration
├── next.config.ts                   # Next.js configuration
├── tailwind.config.ts               # Tailwind CSS configuration
├── tsconfig.json                    # TypeScript configuration
└── package.json                     # Dependencies
```

## 📦 Dependencies

### Core Dependencies
- **next**: ^16.0.1 - React framework for production
- **react**: ^19.2.0 - JavaScript library for building user interfaces
- **react-dom**: ^19.2.0 - React package for working with the DOM
- **typescript**: ^5 - TypeScript language

### UI & Styling
- **tailwindcss**: ^4 - Utility-first CSS framework
- **@tailwindcss/postcss**: ^4 - PostCSS plugin for Tailwind
- **tailwindcss-animate**: ^1.0.7 - Animation utilities for Tailwind
- **next-themes**: ^0.4.6 - Theme management (dark/light mode)
- **lucide-react**: ^0.553.0 - Beautiful & consistent icon library
- **class-variance-authority**: ^0.7.1 - CSS variant utilities
- **clsx**: ^2.1.1 - Utility for constructing className strings
- **tailwind-merge**: ^3.3.1 - Merge Tailwind classes without conflicts

### Radix UI Components (Shadcn/ui)
- **@radix-ui/react-dialog**: ^1.1.15 - Dialog/modal component
- **@radix-ui/react-dropdown-menu**: ^2.1.16 - Dropdown menu
- **@radix-ui/react-label**: ^2.1.8 - Accessible label component
- **@radix-ui/react-select**: ^2.2.6 - Select component
- **@radix-ui/react-slot**: ^1.2.4 - Slot component for composition
- **@radix-ui/react-collapsible**: ^1.1.12 - Collapsible component

### Form & Validation
- **react-hook-form**: ^7.66.0 - Performant form library
- **@hookform/resolvers**: ^5.2.2 - Validation resolvers for React Hook Form
- **zod**: ^3.23.8 - TypeScript-first schema validation

### Data & State Management
- **zustand**: ^5.0.8 - Lightweight state management
- **@tanstack/react-table**: ^8.21.3 - Headless table library
- **axios**: ^1.13.2 - Promise-based HTTP client

### Additional Features
- **sonner**: ^2.0.7 - Toast notifications
- **react-image-crop**: ^11.0.10 - Image cropping component

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Create a `.env.local` file based on `.env.local.example`:

```bash
cp .env.local.example .env.local
```

4. Update the environment variables:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

Build the application for production:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

### Start Production Server

```bash
npm run start
# or
yarn start
# or
pnpm start
```

## 🏗️ Application Modules

### Frontend Module
- Landing page with language selection
- Separate pages for each foreign language
- Responsive design with Tailwind CSS

### Auth Module
- **Login**: User authentication with email/password
- **Register**: New user registration
- **Forgot Password**: Password reset functionality
- JWT token-based authentication
- Protected routes with middleware

### Admin Module
- **Dashboard**: Overview of system statistics
- **Pages Management**: Create, edit, and manage foreign language pages
- **Enquiries**: View and respond to user enquiries
- **eLearning Management**: Manage courses, lessons, and content
- Collapsible sidebar navigation
- Role-based access control

### User Module
- **Student Portal**: Access to enrolled courses
- **eLearning**: Interactive course content and progress tracking
- User profile management

## 🔐 Authentication Flow

1. User logs in via `/login`
2. JWT token is stored in localStorage
3. Token is automatically attached to API requests via Axios interceptor
4. Middleware protects routes based on authentication status
5. Unauthorized access redirects to login page

## 🎨 UI Components

The project uses Shadcn/ui components built on top of Radix UI primitives. Components are located in `src/components/ui/` and can be customized via the `components.json` configuration.

## 📝 Form Validation

Forms use React Hook Form with Zod schema validation for type-safe form handling:

```typescript
const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
```

## 🌐 API Integration

API calls are handled through a centralized HTTP client (`src/lib/http/http-client.ts`) with:
- Automatic token injection
- Request/response interceptors
- Error handling
- TypeScript types for responses

## 📱 Responsive Design

The application is fully responsive with:
- Mobile-first approach
- Collapsible sidebar for admin panel
- Adaptive layouts for different screen sizes
- Custom `useMobile` hook for responsive behavior

## 🔧 Configuration Files

- **next.config.ts**: Next.js configuration
- **tailwind.config.ts**: Tailwind CSS customization
- **tsconfig.json**: TypeScript compiler options
- **components.json**: Shadcn/ui component configuration

## 📄 License

This project is private and proprietary.

## 🤝 Contributing

This is a private project. Contact the project maintainer for contribution guidelines.
