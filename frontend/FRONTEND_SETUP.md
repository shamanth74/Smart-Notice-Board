# Frontend Setup Instructions

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Initial Setup

### 1. Navigate to Frontend Directory

```bash
cd frontend
```

### 2. Install Dependencies

```bash
npm install
```

This will install all dependencies including:
- React 18
- Vite
- React Router DOM
- Tailwind CSS
- shadcn/ui utilities (clsx, tailwind-merge)
- Other required packages

### 3. Install Additional shadcn/ui Dependencies

The following are already in package.json, but if you need to add them manually:

```bash
npm install clsx tailwind-merge
npm install -D tailwindcss-animate
```

### 4. Initialize shadcn/ui (Optional - for adding components later)

```bash
npx shadcn-ui@latest init
```

When prompted:
- **Style:** default
- **Base color:** slate
- **CSS variables:** yes

## Project Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── AdminLogin.jsx
│   │   └── AdminDashboard.jsx
│   ├── lib/
│   │   └── utils.js          # shadcn/ui utility functions
│   ├── App.jsx               # Main app with routes
│   ├── main.jsx              # Entry point
│   └── index.css             # Tailwind CSS imports
├── components.json           # shadcn/ui config
├── tailwind.config.cjs       # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
├── vite.config.js            # Vite configuration
└── package.json
```

## Running the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Available Routes

- `/` - Home page (public)
- `/admin/login` - Admin login page
- `/admin/dashboard` - Admin dashboard (protected)

## Adding shadcn/ui Components

To add shadcn/ui components (e.g., Button, Card):

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
```

Components will be added to `src/components/ui/`

## Using shadcn/ui Components

Import and use components like this:

```jsx
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

function MyComponent() {
  return (
    <Card>
      <Button>Click me</Button>
    </Card>
  )
}
```

## Build for Production

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

