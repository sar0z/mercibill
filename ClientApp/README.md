# Invoice Manager - React + TypeScript Frontend

Modern, beautiful invoice management system built with React, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### 1. Install Dependencies

```powershell
npm install
```

### 2. Development Mode

```powershell
npm run dev
```

The app will run on `http://localhost:5173` with API proxy to `http://localhost:5000`

### 3. Build for Production

```powershell
npm run build
```

This will:
- Compile TypeScript
- Build React app with Vite
- Output to `../wwwroot` folder (served by .NET app)

## 📁 Project Structure

```
ClientApp/
├── src/
│   ├── components/          # React components
│   │   ├── CreateInvoice.tsx
│   │   ├── InvoicePreview.tsx
│   │   ├── InvoiceHistory.tsx
│   │   ├── ClientsManagement.tsx
│   │   ├── ClientModal.tsx
│   │   ├── BanksManagement.tsx
│   │   ├── BankModal.tsx
│   │   └── SettingsPage.tsx
│   ├── services/            # API service layer
│   │   └── api.ts
│   ├── utils/               # Utility functions
│   │   └── numberToWords.ts
│   ├── types.ts             # TypeScript type definitions
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Tailwind CSS
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🛠️ Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first CSS
- **Lucide React** - Beautiful icons

## 🎨 Features

- Modern, clean UI with Tailwind CSS
- Fully typed with TypeScript
- Responsive design
- Print-optimized invoices
- Real-time form validation
- Modal dialogs for CRUD operations
- Sidebar navigation

## 📝 Development

### Run Development Server

```powershell
npm run dev
```

### Build for Production

```powershell
npm run build
```

### Preview Production Build

```powershell
npm run preview
```

## 🔧 Configuration

### Vite Config (`vite.config.ts`)

- Build output: `../wwwroot`
- API proxy: `/api` → `http://localhost:5000`
- Dev server port: `5173`

### Tailwind Config (`tailwind.config.js`)

- Custom primary color palette
- Configured for all `.tsx` and `.jsx` files

### TypeScript Config (`tsconfig.json`)

- Strict mode enabled
- React JSX transform
- ES2020 target

## 🌐 API Integration

All API calls are in `src/services/api.ts`:

- Invoices CRUD
- Clients CRUD
- Banks CRUD
- Configurations management

## 📦 Building for .NET

The build process outputs to `../wwwroot` which is served by the .NET application:

1. Run `npm run build` in ClientApp folder
2. Files are output to `wwwroot/`
3. .NET serves the React app as static files
4. API calls go to `/api/*` endpoints

## 🎯 Key Components

### CreateInvoice
- Form with client/bank selection
- Auto-populated defaults
- Amount to words conversion
- Invoice preview

### InvoicePreview
- Print-optimized layout
- Compact design
- Professional formatting

### ClientsManagement / BanksManagement
- CRUD operations
- Modal-based editing
- List view with actions

### SettingsPage
- Configure defaults
- Update invoice prefix

## 💡 Tips

- All TypeScript errors will resolve after `npm install`
- CSS warnings about `@tailwind` are normal (processed by PostCSS)
- Use `npm run dev` for development with hot reload
- Build before deploying .NET app

## 🔄 Workflow

1. **Development**: `npm run dev` (React dev server with API proxy)
2. **Build**: `npm run build` (outputs to wwwroot)
3. **Deploy**: Run .NET app (serves built React app)
