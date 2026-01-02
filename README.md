# Mercibill

A modern, full-stack invoice management application built with React and .NET 9. Mercibill streamlines the process of creating, managing, and tracking invoices with a beautiful, user-friendly interface.

## 🚀 Features

### Invoice Management
- **Create Invoices**: Generate professional invoices with customizable details
- **Editable Invoice Numbers**: Customize invoice numbers with optional prefixes
- **Invoice History**: View, edit, and manage all past invoices
- **Print-Optimized**: Beautiful print layout for professional invoice documents
- **Dynamic Page Titles**: Browser tab shows "Invoice-[Month]-[Year]" when previewing invoices

### Email Generation
- **Generate Email**: Automatically create professional email templates for invoices
- **Editable Templates**: Customize email subject and body before sending
- **Smart Placeholders**: Automatically replaces client name, billing contact, and invoice details
- **Multiple Options**: Open in email client or copy to clipboard

### Client Management
- **Client Database**: Store and manage client information
- **Billing Contacts**: Add billing contact name and email for each client
- **Default Amounts**: Set default invoice amounts per client
- **Active/Inactive Status**: Manage client status

### Bank Management
- **Multiple Banks**: Store multiple bank account details
- **Complete Information**: Account name, number, bank name, branch, and SWIFT code
- **Easy Selection**: Quick bank selection during invoice creation

### Service Management
- **Service Catalog**: Maintain a list of services provided
- **Default Service**: "Software Development Service" included
- **Service Selection**: Choose service during invoice creation
- **Service Display**: Services appear as first item in invoice description

### Configuration
- **Invoice Numbering**: Customize invoice number prefix and counter
- **Default Settings**: Set default "From" name for invoices
- **Reset Counter**: Reset invoice counter when needed

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and optimized builds
- **Tailwind CSS** for modern, responsive styling
- **Lucide React** for beautiful icons
- **Nunito Font** for clean typography

### Backend
- **.NET 9** with ASP.NET Core Web API
- **Entity Framework Core** with SQLite
- **Swagger/OpenAPI** for API documentation
- **Self-Contained Deployment** for easy distribution

## 📋 Prerequisites

Before running the project, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **.NET 9 SDK** - [Download](https://dotnet.microsoft.com/download/dotnet/9.0)
- **npm** (comes with Node.js)

## 🚀 Getting Started

### 1. Clone or Download the Project

```bash
cd f:/OwnProject/InvoiceManager
```

### 2. Install Frontend Dependencies

```bash
cd ClientApp
npm install
cd ..
```

### 3. Build the React Application

```bash
cd ClientApp
npm run build
cd ..
```

### 4. Run Database Migrations

The database will be automatically created when you first run the application. However, if you need to manually create or update the database:

```bash
dotnet ef database update
```

### 5. Run the Application

```bash
dotnet run
```

The application will:
- Start the .NET backend server
- Serve the React frontend
- Automatically open your default browser
- Be available at `http://localhost:5000` (or the port shown in the console)

## 🏗️ Build for Production

### Option 1: Build Only

```bash
dotnet build
```

This will:
- Automatically build the React app
- Compile the .NET application
- Output to `bin/Debug/net9.0/win-x64/`

### Option 2: Publish (Self-Contained Executable)

```bash
dotnet publish -c Release
```

This will:
- Build the React app
- Compile and publish the .NET application
- Create a self-contained executable
- Output to `bin/Release/net9.0/win-x64/publish/`
- Generate `Mercibill.exe` that can run without .NET SDK installed

## 📁 Project Structure

```
InvoiceManager/
├── ClientApp/                  # React Frontend
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── services/          # API service layer
│   │   ├── types.ts           # TypeScript interfaces
│   │   ├── App.tsx            # Main app component
│   │   └── main.tsx           # Entry point
│   ├── public/                # Static assets
│   ├── index.html             # HTML template
│   ├── package.json           # npm dependencies
│   └── vite.config.ts         # Vite configuration
├── Controllers/               # API Controllers
│   ├── InvoicesController.cs
│   ├── ClientsController.cs
│   ├── BanksController.cs
│   ├── ServicesController.cs
│   └── ConfigurationsController.cs
├── Models/                    # Data models
│   ├── Invoice.cs
│   ├── Client.cs
│   ├── Bank.cs
│   ├── Service.cs
│   └── AppConfiguration.cs
├── Data/                      # Database context
│   └── InvoiceDbContext.cs
├── Migrations/                # EF Core migrations
├── wwwroot/                   # Compiled React app (auto-generated)
├── Program.cs                 # Application entry point
├── InvoiceManager.csproj      # .NET project file
└── README.md                  # This file
```

## 🗄️ Database

The application uses **SQLite** for data storage. The database file is automatically created at:

```
bin/Debug/net9.0/win-x64/aaDatabase/InvoiceManager.db
```

### Default Data

The application comes pre-seeded with:
- **Client**: Highstep Technologies Inc.
- **Bank**: Nabil Bank
- **Service**: Software Development Service
- **Configuration**: Default settings for invoice numbering

## 🎨 Features in Detail

### Invoice Creation Workflow

1. Navigate to "Create Invoice" tab
2. Fill in invoice details:
   - From name (auto-filled from settings)
   - Select client (auto-fills billing information)
   - Select service (defaults to first service)
   - Select bank account
   - Enter billed month (e.g., "December 2024")
   - Add description
   - Enter amount (auto-generates amount in words)
3. Click "Create Invoice"
4. Preview the invoice
5. Print or generate email

### Email Generation

1. View any invoice (from history or after creation)
2. Click "Generate Email" button
3. Email modal opens with pre-filled template:
   - **To**: Client's billing contact email
   - **Subject**: Invoice for [Month, Year]
   - **Body**: Professional template with invoice details
4. Edit subject/body as needed
5. Click "Open in Email Client" or "Copy to Clipboard"

### Invoice Numbering

- **Format**: `[Prefix]-[Counter]` or just `[Counter]` if no prefix
- **Example with prefix**: `INV-01`, `INV-02`, `INV-03`
- **Example without prefix**: `01`, `02`, `03`
- **Customizable**: Set prefix and counter in Settings
- **Auto-increment**: Counter automatically increments after each invoice

## 🔧 Configuration

### Settings Page

Access via the "Settings" tab to configure:
- **Default From Name**: Your name or company name
- **Invoice Number Prefix**: Optional prefix (e.g., "INV", "2024")
- **Invoice Number Counter**: Current counter value
- **Reset Counter**: Reset to start from 1

### Client Management

Add/Edit clients with:
- Company name
- Address
- Billing contact name
- Billing contact email
- Default invoice amount

### Bank Management

Add/Edit bank accounts with:
- Bank nickname
- Account name
- Account number
- Bank name
- Branch
- SWIFT code

### Service Management

Add/Edit services:
- Service name (e.g., "Software Development Service", "Consulting")

## 🖨️ Printing Invoices

1. View any invoice
2. Click "Print Invoice" button
3. Browser print dialog opens
4. Select printer or "Save as PDF"
5. Print/Save

The print layout is optimized for professional invoices with:
- Clean, minimal design
- Proper spacing and alignment
- Banking details at the bottom
- Amount in words clearly displayed

## 🐛 Troubleshooting

### Port Already in Use

If port 5000 is already in use, the application will automatically use the next available port. Check the console output for the actual URL.

### Database Issues

If you encounter database issues:

```bash
# Delete the database
dotnet ef database drop --force

# Recreate the database
dotnet ef database update
```

### React Build Fails

If the React build fails:

```bash
cd ClientApp
rm -rf node_modules
npm install
npm run build
cd ..
```

### .NET Build Fails

Ensure you have .NET 9 SDK installed:

```bash
dotnet --version
```

Should show version 9.0.x or higher.

## 📝 Development

### Frontend Development (Hot Reload)

For React development with hot reload:

```bash
cd ClientApp
npm run dev
```

This starts Vite dev server at `http://localhost:5173`

**Note**: You'll still need to run the .NET backend separately:

```bash
dotnet run
```

### Backend Development

The .NET application automatically rebuilds the React app before each build. To disable this during development, comment out the build targets in `InvoiceManager.csproj`.

### Database Migrations

After modifying models, create a new migration:

```bash
dotnet ef migrations add YourMigrationName
dotnet ef database update
```

## 🤝 Contributing

This is a personal project, but suggestions and improvements are welcome!

## 📄 License

This project is for personal/internal use.

## 🎉 Credits

Built with modern web technologies and best practices for a seamless invoice management experience.

---

**Mercibill** - Simplifying invoice management, one bill at a time.
