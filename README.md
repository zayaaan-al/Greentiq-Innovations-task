# Company Sales Dashboard

A modern, responsive sales dashboard built with Next.js 16, TypeScript, and Tailwind CSS. Features a clean UI with dark mode support and Material Design icons.

## Features

- **Responsive Design**: Works seamlessly on desktop and tablet devices
- **Dark Mode Support**: Full dark theme support with Tailwind CSS
- **Component-Based Architecture**: Modular, reusable React components
- **Material Design Icons**: Integrated Material Icons for consistent UI
- **TypeScript**: Type-safe development with full TypeScript support
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout with global styles
│   ├── page.tsx         # Main dashboard page
│   └── globals.css      # Global styles and custom utilities
└── components/
    ├── Sidebar.tsx      # Left navigation sidebar
    ├── Header.tsx       # Top header with search and actions
    ├── CompanyCard.tsx  # Company information card
    ├── SalesTable.tsx   # Sales data table with tabs
    └── RightSidebar.tsx # Right sidebar with preview panel
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port shown in terminal) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Key Components

### Sidebar
Navigation sidebar with icon menu. The active "domain" icon indicates the current section.

### Header
Search bar, notifications, and user controls at the top of the page.

### CompanyCard
Displays company information including address, contact details, and category. Features navigation tabs for different data types.

### SalesTable
Shows sales records with status indicators, dates, amounts, and stages. Includes action buttons for adding, deleting, filtering, and exporting data.

### RightSidebar
Preview panel showing details of the selected sale, including activities and stakeholders. Hidden on smaller screens (xl breakpoint).

## Custom Tailwind Theme

The project includes custom theme colors:
- **Primary**: `#0f5e56` (Dark Teal)
- **Secondary**: `#14b8a6` (Light Teal)
- **Custom backgrounds and surfaces** for light and dark modes

See `tailwind.config.js` for full theme configuration.

## Technologies

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Utility CSS
- [Material Icons](https://fonts.google.com/icons) - Icon library
- [Inter Font](https://fonts.google.com/specimen/Inter) - Typography

## License

Open source project.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
