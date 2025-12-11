# Bravo Contracting & Maintenance Company Website

## Overview

This is a premium corporate website for Bravo Contracting & Maintenance Company, a Saudi national company with 30+ years of experience in maintenance, operation, contracting, and specialized technical services. The website features a modern, animated design with sophisticated micro-interactions, parallax scrolling, and a futuristic engineering aesthetic aligned with Saudi Vision 2030.

The application is a full-stack TypeScript project with a React frontend and Express backend, designed to showcase the company's services, projects, and capabilities across five main sectors: Contracting, Facilities Management, Maintenance & Operation, Specialized Projects, and Private Security.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives with custom styling)
- **Animations**: Custom scroll animations, parallax effects, and mouse-tracking interactions via custom hooks

### Design System
- **Typography**: Inter (primary) and Space Grotesk (accent/numbers) via Google Fonts
- **Color Palette**: Deep blue primary, with construction-accent colors (orange, teal, green)
- **Theme Support**: Light/dark mode with localStorage persistence
- **Language Support**: English/Arabic with RTL support via LanguageContext

### Backend Architecture
- **Runtime**: Node.js with Express
- **API Pattern**: RESTful endpoints prefixed with `/api`
- **Storage**: Abstract storage interface (IStorage) with in-memory implementation (MemStorage)
- **Database Ready**: Drizzle ORM configured for PostgreSQL (schema in `shared/schema.ts`)
- **File Uploads**: Multer for handling multipart/form-data (images stored in `attached_assets/`)

### Admin Panel
- **Access**: `/admin/login` with credentials (admin/admin123)
- **Authentication**: Bearer token via Authorization header, stored in localStorage
- **Features**:
  - Dashboard with statistics overview
  - Projects management (CRUD with image upload)
  - Career requests management
  - Contact requests management
  - News articles management
  - Site settings

### API Endpoints
**Public:**
- `GET /api/projects` - List all projects
- `GET /api/projects/:id` - Get single project details
- `POST /api/contact` - Submit contact form
- `POST /api/careers` - Submit career application

**Admin (requires Bearer token):**
- `POST /api/admin/login` - Authenticate admin
- `POST /api/admin/upload` - Upload image file
- `GET/POST/PATCH/DELETE /api/admin/projects` - Manage projects
- `GET/PATCH/DELETE /api/admin/careers` - Manage career requests
- `GET/PATCH/DELETE /api/admin/contacts` - Manage contact requests
- `GET/POST/PATCH/DELETE /api/admin/news` - Manage news articles
- `GET/PATCH /api/admin/settings` - Manage site settings

### Build System
- **Development**: Vite with HMR for frontend, tsx for backend
- **Production**: esbuild bundles server with key dependencies, Vite builds static frontend
- **Output**: `dist/` directory with `index.cjs` (server) and `public/` (frontend assets)

### Project Structure
```
├── client/src/          # React frontend
│   ├── components/      # UI components (sections, cards, navigation)
│   ├── pages/           # Route pages (home, about, sectors, etc.)
│   ├── hooks/           # Custom React hooks (scroll animation, mobile detection)
│   ├── contexts/        # React contexts (LanguageContext)
│   └── lib/             # Utilities (queryClient, cn helper)
├── server/              # Express backend
│   ├── routes.ts        # API route definitions
│   ├── storage.ts       # Data storage interface
│   └── static.ts        # Static file serving
├── shared/              # Shared code between frontend/backend
│   └── schema.ts        # Drizzle database schema
└── attached_assets/     # Static assets (images, brand materials)
```

## External Dependencies

### Database
- **Drizzle ORM**: SQL toolkit configured for PostgreSQL
- **Schema Location**: `shared/schema.ts` defines users table with UUID primary keys
- **Migrations**: Output to `./migrations` directory via drizzle-kit

### UI/UX Libraries
- **Radix UI**: Full suite of accessible primitives (dialog, dropdown, tabs, etc.)
- **Lucide React**: Icon library
- **react-icons**: Additional icons (social media brands)
- **class-variance-authority**: Component variant management
- **embla-carousel-react**: Carousel functionality

### Form Handling
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Validation resolvers
- **zod**: Schema validation (integrated with drizzle-zod)

### Development Tools
- **Replit Plugins**: Runtime error overlay, cartographer, dev banner (development only)
- **TypeScript**: Strict mode enabled with path aliases (@/, @shared/, @assets/)