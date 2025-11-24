# ObserverUI

A modern React frontend application for a production-ready boilerplate featuring role-based authentication, permission management, and Clean Architecture principles.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open http://localhost:3000 in your browser
```

**Default Login Credentials:**
- Username: `admin`
- Password: `admin123`

## ✨ Features

- **Modern Design**: Clean UI with blue (#2B5F86) and orange (#F47F20) color scheme
- **Responsive**: Mobile and desktop compatible design
- **TypeScript**: Type-safe code structure
- **Role-Based Access Control**: Permission-based authorization system
- **User Management**: User CRUD operations with multiple role assignment
- **Role Management**: Create, edit roles and assign permissions
- **Menu Management**: Hierarchical menu structure with drag-and-drop support
- **Permission Management**: Category-based permission viewing and management

## 🛠️ Installation

### Prerequisites

- Node.js 16+ (recommended 18+)
- npm or yarn

### Steps

#### Method 1: Automated Installation (Recommended)

Ready-to-use installation scripts for Windows:

**PowerShell:**
```powershell
.\install.ps1
```

**Command Prompt:**
```cmd
install.bat
```

#### Method 2: Manual Installation

1. Install dependencies:
```bash
npm install
```

If you encounter errors:
```bash
npm install --legacy-peer-deps
```

2. Configure environment file:
```bash
# .env file is already created
# Edit .env file to configure API URL:
VITE_API_URL=http://localhost:5258/api
```

3. Start development server:
```bash
npm run dev
```

The application will run at http://localhost:3000

> **Note**: If you're using Node.js 16.x and encountering errors, it's recommended to upgrade to Node.js 18+ or 20+.

## 📦 Build

To create a production build:
```bash
npm run build
```

Build files will be generated in the `dist/` folder.

## 🏗️ Project Structure

```
src/
├── components/          # Reusable components
│   ├── ui/             # UI components (Button, Input, Card, etc.)
│   ├── Layout.tsx      # Main layout component
│   └── ProtectedRoute.tsx  # Protected route wrapper
├── pages/              # Page components
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── UsersPage.tsx
│   ├── RolesPage.tsx
│   └── MenusPage.tsx
├── services/           # API services
│   ├── api.ts          # Axios client and interceptors
│   ├── authService.ts
│   ├── userService.ts
│   ├── roleService.ts
│   ├── permissionService.ts
│   └── menuService.ts
├── store/              # State management (Zustand)
│   └── authStore.ts
├── theme/              # Theme and style configuration
│   └── index.ts
├── types/              # TypeScript types
│   └── index.ts
├── App.tsx             # Main application component
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## 🔐 Authentication

The application uses JWT-based authentication:

1. Login with username and password on the login page
2. Token is automatically stored in localStorage
3. Bearer token is added to every API request
4. Automatic redirect to login page on 401 status

## 📱 User Interface

### Login Page
- Username and password authentication
- Forgot password feature

### Dashboard
- Welcome message
- System statistics
- Quick access cards

### Users
- User list (table view)
- Create new user
- Edit user (multiple role assignment)
- Delete user

### Roles
- Role list
- Create new role
- Edit role
- Assign permissions to role (category-based)
- Delete role

### Menus
- Hierarchical menu tree
- Create new menu
- Add sub-menu
- Edit menu
- Delete menu

## 🎨 Design System

### Color Palette
- **Primary (Blue)**: #2B5F86
- **Secondary (Orange)**: #F47F20
- **Success**: #10B981
- **Error**: #EF4444
- **Warning**: #F59E0B
- **Info**: #3B82F6

### Typography
- **Main Font**: Inter (Google Fonts)
- Free and open source

### Components
- Button (5 variants: primary, secondary, outline, danger, success)
- Input (with label and error support)
- Card (with header and shadow effect)
- Modal (with overlay and close)
- Alert (4 types: success, error, warning, info)

## 🔧 Technologies

- **React 18.2**: UI library
- **TypeScript 5.3**: Type-safe development
- **Vite 5.0**: Fast build tool
- **React Router 6.20**: Routing
- **Axios 1.6**: HTTP client
- **Zustand 4.4**: State management
- **Bootstrap 5**: CSS framework
- **Google Fonts**: Inter font family

## 📝 API Integration

Backend API endpoints:

- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user
- `GET /api/roles` - Get all roles
- `POST /api/roles` - Create role
- `GET /api/roles/{id}/permissions` - Get role permissions
- `POST /api/roles/{id}/assign-permissions` - Assign permissions
- `GET /api/permissions` - Get all permissions
- `GET /api/menus/hierarchy` - Get menu hierarchy
- `POST /api/menus` - Create menu

## 🐛 Debugging

Keep the browser console open during development. Axios interceptors catch and display all API errors.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is built with free and open-source resources.

## 👥 Authors

Designed to work seamlessly with ObserverNetLite API backend.
