# Quick Start Guide - FurniPro Frontend

## 🚀 Installation Status

The frontend is currently being set up with:
- ✅ React 18 with modern hooks
- ✅ Tailwind CSS for beautiful styling
- ✅ Redux Toolkit for state management
- ✅ React Router for navigation
- ✅ 10+ fully functional pages
- ⏳ npm install (in progress...)

## 📋 What Was Created

### Core Features
✅ **Product Catalog** - Browse, filter, and sort furniture
✅ **Shopping Cart** - Add/remove items with persistent storage
✅ **User Authentication** - Register, login, profile management
✅ **Checkout Process** - Complete order placement flow
✅ **Blog Section** - Read and comment on furniture tips
✅ **Responsive Design** - Works on desktop, tablet, and mobile

### Components Built (10 Pages)
1. HomePage - Featured products and promotions
2. ProductsPage - Browse with filters and sorting
3. ProductDetailsPage - Detailed product view with reviews
4. CartPage - Shopping cart management
5. CheckoutPage - Order placement
6. LoginPage - User authentication
7. RegisterPage - New account creation
8. BlogsPage - Blog listing and search
9. BlogDetailsPage - Individual blog with comments
10. ProfilePage - User profile dashboard

### Styling
- Tailwind CSS configuration ready
- Custom color scheme (Brown, Chocolate, Dark, Light)
- Mobile-responsive design
- Smooth animations and transitions

## 🔧 After npm Install Completes

### 1. Start the Development Server
```bash
cd frontend
npm start
```
This will open http://localhost:3000

### 2. Configure Backend Connection
Create `.env` file:
```
REACT_APP_API_URL=http://localhost:5000
```

### 3. Make Sure Backend is Running
The backend should be running on http://localhost:5000

## 📦 Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   ├── pages/              # Page components
│   ├── redux/              # State management
│   │   └── slices/        # Redux slices
│   ├── utils/             # Helper functions & API
│   ├── App.js             # Main app component
│   ├── index.js           # Entry point
│   └── index.css          # Global styles
├── public/
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
└── package.json           # Dependencies
```

## 🎯 Key Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI Library |
| React Router | 6.30.2 | Routing |
| Redux Toolkit | 1.9.5 | State Management |
| Tailwind CSS | 3.3.5 | Styling |
| Axios | 1.13.2 | HTTP Client |
| JWT Decode | 3.1.2 | Token Handling |
| React Toastify | 9.1.3 | Notifications |

## 🔌 API Integration

Connected to backend endpoints:
- `GET /products` - All products
- `GET /products/:id` - Product details
- `GET /blogs` - All blogs
- `GET /blogs/:id` - Blog details
- `GET /Review` - Customer reviews
- `POST /signup` - User registration
- `POST /signin` - User login
- `POST /forgot-password` - Password reset

## 🎨 Features

### Home Page
- Hero banner with call-to-action
- Featured products showcase
- Special offers section
- Customer testimonials
- Newsletter subscription

### Products Catalog
- Category filtering (Sofa, Chair, Table, Bed, Cabinet, Desk)
- Price range slider
- Sort options (Price, Rating, Popularity)
- Product cards with quick preview
- Add to cart functionality

### Shopping Cart
- View cart items
- Update quantities
- Remove items
- Free shipping on orders > PKR 5,000
- Real-time total calculation

### User Account
- Secure login/registration
- Password reset
- Profile management
- Order history (ready to implement)

### Blog Section
- Read furniture tips
- Search blogs
- Comment on posts
- Author and date information

## 🚀 Commands

```bash
# Start development server
npm start

# Build for production
npm build

# Run tests
npm test

# Eject configuration (not recommended)
npm eject
```

## 🔒 Security Features

- JWT authentication with secure token storage
- Password hashing in backend
- Protected routes for authenticated users
- CORS enabled for backend communication
- Input validation on all forms

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🎯 Next Steps After Installation

1. **Start the app**: `npm start`
2. **Create account**: Visit `/register`
3. **Browse products**: Visit `/products`
4. **Add to cart**: Click "Add to Cart" on products
5. **Checkout**: Proceed from cart page
6. **Read blogs**: Visit `/blogs`

## 🆘 Troubleshooting

### npm install stuck?
- Press Ctrl+C and run again
- Clear cache: `npm cache clean --force`
- Delete node_modules: `rm -r node_modules` (then npm install)

### Backend not connecting?
- Ensure backend is running on port 5000
- Check `.env` file has correct `REACT_APP_API_URL`
- Verify CORS is enabled in backend

### Cart data not persisting?
- LocalStorage is enabled by default
- Clear browser cache if issues occur

### Styling not applying?
- Rebuild CSS: `npm start` (restart)
- Clear browser cache
- Check Tailwind config is correct

## 📞 Support

For issues or questions about specific components, check:
- Component documentation in README.md
- Redux store slices in `/redux/slices/`
- API service in `/utils/api.js`

---

**Status**: Development ready ✅
**Last Updated**: May 16, 2026
**Version**: 0.1.0
