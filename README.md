# ResumeForge

A modern, feature-rich resume builder web application that allows users to create, customize, and download professional resumes with ease. Built with React, TypeScript, and Tailwind CSS for a seamless user experience.

## Features

- **Interactive Resume Builder**: Create resumes with multiple sections (Personal Info, Education, Experience, Skills, Projects)
- **Live Preview**: See real-time updates as you build your resume
- **PDF Export**: Download your resume as a PDF file
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Form Validation**: Built-in validation using React Hook Form and Zod
- **Accessible UI Components**: Uses Radix UI for accessible, unstyled components
- **Dark Mode Support**: Theme switching with next-themes
- **Rich Component Library**: Pre-built UI components with shadcn styling

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/your-username/ResumeForge.git
cd ResumeForge
```

### Prerequisites

- Node.js 18+ or Bun runtime
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Install dependencies**:

```bash
# Using npm
npm install

# Using bun
bun install

# Using yarn
yarn install

# Using pnpm
pnpm install
```

2. **Start the development server**:

```bash
npm run dev
```

The application will open at `http://localhost:8080`

3. **Build for production**:

```bash
npm run build
```

4. **Preview production build**:

```bash
npm run preview
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build optimized production bundle
- `npm run build:dev` - Build with development mode
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview production build locally

## Tools & Technologies

### Frontend Framework
- **React** (^18.3.1) - UI library for building interactive components
- **TypeScript** (^5.8.3) - Typed JavaScript for safer code

### Build & Development
- **Vite** (^7.3.0) - Fast frontend build tool and dev server
- **@vitejs/plugin-react-swc** (^3.11.0) - Optimized React compilation with SWC

### Styling & Layout
- **Tailwind CSS** (^3.4.17) - Utility-first CSS framework
- **Autoprefixer** (^10.4.21) - PostCSS plugin for vendor prefixes
- **PostCSS** (^8.5.6) - CSS transformation tool
- **tailwindcss-animate** (^1.0.7) - Animation utilities for Tailwind
- **tailwind-merge** (^2.6.0) - Merge Tailwind CSS classes
- **@tailwindcss/typography** (^0.5.16) - Typography plugin for Tailwind

### UI Components & Libraries
- **Radix UI** - Unstyled, accessible component library:
  - Accordion, Alert Dialog, Alert, Avatar, Badge, Breadcrumb
  - Button, Calendar, Card, Carousel, Checkbox, Collapsible
  - Command, Context Menu, Dialog, Drawer, Dropdown Menu
  - Hover Card, Label, Menubar, Navigation Menu, Pagination
  - Popover, Progress, Radio Group, Scroll Area, Select
  - Separator, Sheet, Sidebar, Skeleton, Slider, Switch
  - Tabs, Toast, Toggle, Tooltip, and more
- **lucide-react** (^0.462.0) - Beautiful icon library
- **cmdk** (^1.1.1) - Command menu component
- **Sonner** (^1.7.4) - Toast notification library
- **Embla Carousel** (^8.6.0) - Carousel component library

### Form Handling & Validation
- **React Hook Form** (^7.61.1) - Performant, flexible form library
- **@hookform/resolvers** (^3.10.0) - Resolvers for validation schemas
- **Zod** (^3.25.76) - TypeScript-first schema validation

### UI Utilities & State Management
- **class-variance-authority** (^0.7.1) - Type-safe CSS class builder
- **clsx** (^2.1.1) - Utility for constructing className strings
- **date-fns** (^3.6.0) - Modern date utility library
- **next-themes** (^0.3.0) - Theme switcher for React
- **@tanstack/react-query** (^5.83.0) - Server state management
- **input-otp** (^1.4.2) - OTP input component
- **react-day-picker** (^8.10.1) - Date picker component
- **react-resizable-panels** (^2.1.9) - Resizable panel layout
- **vaul** (^0.9.9) - Drawer component
- **recharts** (^2.15.4) - Chart library for data visualization

### Document Export
- **html2pdf.js** (^0.13.0) - Convert HTML to PDF files

### Routing
- **react-router-dom** (^6.30.1) - Client-side routing

### Code Quality
- **ESLint** (^9.32.0) - JavaScript linter
- **@eslint/js** (^9.32.0) - ESLint JS config
- **typescript-eslint** (^8.38.0) - TypeScript support for ESLint
- **eslint-plugin-react-hooks** (^5.2.0) - React hooks linting
- **eslint-plugin-react-refresh** (^0.4.20) - React refresh linting

### Type Definitions
- **@types/react** (^18.3.23) - React type definitions
- **@types/react-dom** (^18.3.7) - React DOM type definitions
- **@types/node** (^22.16.5) - Node.js type definitions
- **globals** (^15.15.0) - Global variable types

### Development Tools
- **lovable-tagger** (^1.1.11) - Component tagging utility
- **Bun** - Fast JavaScript runtime and package manager

## Project Structure

```
src/
├── components/
│   ├── NavLink.tsx
│   ├── resume/
│   │   ├── EducationForm.tsx
│   │   ├── ExperienceForm.tsx
│   │   ├── PersonalInfoForm.tsx
│   │   ├── ProjectsForm.tsx
│   │   ├── ResumeBuilder.tsx
│   │   ├── ResumePreview.tsx
│   │   └── SkillsForm.tsx
│   └── ui/
│       ├── accordion.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── form.tsx
│       ├── input.tsx
│       └── (50+ other UI components)
├── hooks/
│   ├── use-mobile.tsx
│   ├── use-toast.ts
│   └── useResumeData.ts
├── lib/
│   └── utils.ts
├── pages/
│   ├── Index.tsx
│   └── NotFound.tsx
├── types/
│   └── resume.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Configuration Files

- `vite.config.ts` - Vite build configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.ts` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration
- `eslint.config.js` - ESLint configuration
- `components.json` - shadcn component configuration

## License

This project is open source and available under the MIT License.

## Contributing

We welcome contributions! Please feel free to submit a Pull Request.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Happy Resume Building!** 🚀
