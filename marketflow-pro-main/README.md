# Multi-Vendor E-Commerce Platform

A modern, full-featured multi-vendor e-commerce platform built with React, TypeScript, Vite, and Firebase. This platform supports user authentication with role-based access control, persistent shopping carts, and comprehensive admin/vendor management panels.

## Features

### 🛒 Core E-Commerce Features
- **Product Catalog**: Browse products by category with search functionality
- **Product Details**: Detailed product pages with images and descriptions
- **Shopping Cart**: Persistent cart that saves across sessions for logged-in users
- **User Authentication**: Secure login/signup with Firebase Authentication

### 👥 Multi-Vendor System
- **Role-Based Access**: Three user roles - Customer, Vendor, and Admin
- **Vendor Panel**: Vendors can add, edit, and delete their own products
- **Admin Panel**: Admins can manage all users and assign roles

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Shadcn/UI Components**: Beautiful, accessible UI components
- **Dark/Light Theme**: Theme switching support
- **Smooth Animations**: Framer Motion animations for better UX

### 🔧 Technical Features
- **Firebase Integration**: Authentication, Firestore database, and Storage
- **TypeScript**: Full type safety throughout the application
- **React Query**: Efficient data fetching and caching
- **Form Validation**: React Hook Form with Zod validation
- **State Management**: Context API for global state

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Firebase project with Authentication and Firestore enabled

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd marketflow-pro-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Create a Firebase project at https://console.firebase.google.com/
   - Enable Authentication with Email/Password provider
   - Enable Firestore Database
   - Enable Storage (optional, for product images)
   - Copy your Firebase config to `src/lib/firebase.ts`

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:8082`

## User Roles & Permissions

### Customer (Default)
- Browse and search products
- Add products to cart
- Persistent cart across sessions
- View order history (future feature)

### Vendor
- All customer permissions
- Access to Vendor Panel (`/vendor`)
- Add new products
- Edit/delete their own products
- View their product analytics

### Admin
- All vendor permissions
- Access to Admin Panel (`/admin`)
- Manage all users (view, assign roles)
- Access to all vendor panels
- System-wide analytics and management

## Project Structure

```
src/
├── components/
│   ├── layout/          # Header, Footer components
│   └── ui/             # Reusable UI components (Shadcn)
├── context/
│   ├── AuthContext.tsx # Authentication state management
│   └── CartContext.tsx # Shopping cart state management
├── data/
│   └── products.ts     # Product data types and sample data
├── hooks/              # Custom React hooks
├── lib/
│   ├── firebase.ts     # Firebase configuration
│   └── firebaseService.ts # Firebase service functions
├── pages/              # Page components
│   ├── AdminPanel.tsx  # Admin management interface
│   ├── VendorPanel.tsx # Vendor product management
│   ├── Login.tsx       # User login
│   ├── Signup.tsx      # User registration
│   ├── Cart.tsx        # Shopping cart
│   ├── Products.tsx    # Product listing
│   └── ProductDetail.tsx # Individual product view
└── App.tsx             # Main app component with routing
```

## API Reference

### Authentication
- `signupWithEmail(email, password, name, role)` - Register new user
- `loginWithEmail(email, password)` - Login user
- `logout()` - Logout current user

### Products
- `getProducts()` - Fetch all products
- `getProductById(id)` - Fetch single product
- `addProduct(product)` - Add new product (vendors only)
- `updateProduct(id, product)` - Update product (owner/vendor only)
- `deleteProduct(id)` - Delete product (owner/vendor only)

### User Management (Admin)
- `getUsers()` - Fetch all users
- `updateUserRole(uid, role)` - Change user role

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

### Adding New Features
1. Create components in appropriate directories
2. Add routes in `App.tsx`
3. Update navigation in `Header.tsx` if needed
4. Add Firebase functions in `firebaseService.ts`
5. Update types in relevant files

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Environment Variables
Create a `.env` file for sensitive configuration:
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please contact the development team or create an issue in the repository.
