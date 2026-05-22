# FurniPro Frontend

A modern React furniture e-commerce application with Tailwind CSS styling.

## Features

- **Product Catalog**: Browse and search furniture products
- **Shopping Cart**: Add/remove items with quantity management
- **User Authentication**: Sign up, login, and profile management
- **Product Details**: View detailed product information with reviews
- **Blog Section**: Read and comment on furniture blogs
- **Checkout**: Complete purchase process
- **Responsive Design**: Mobile-friendly interface
- **Redux State Management**: Efficient state handling

## Project Structure

```
frontend/
├── public/                 # Static files
├── src/
│   ├── components/        # Reusable components
│   │   ├── Header.jsx
│   │   ├── Navigation.jsx
│   │   ├── Footer.jsx
│   │   └── ProductCard.jsx
│   ├── pages/            # Page components
│   │   ├── HomePage.jsx
│   │   ├── ProductsPage.jsx
│   │   ├── ProductDetailsPage.jsx
│   │   ├── CartPage.jsx
│   │   ├── CheckoutPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── BlogsPage.jsx
│   │   ├── BlogDetailsPage.jsx
│   │   └── ProfilePage.jsx
│   ├── redux/            # Redux store and slices
│   │   ├── store.js
│   │   └── slices/
│   │       ├── cartSlice.js
│   │       ├── authSlice.js
│   │       └── productsSlice.js
│   ├── utils/            # Utility functions
│   │   └── api.js        # API service with axios
│   ├── App.js            # Main App component
│   ├── index.js          # Entry point
│   └── index.css         # Tailwind styles
├── tailwind.config.js    # Tailwind configuration
├── postcss.config.js     # PostCSS configuration
├── package.json          # Dependencies
└── .env.example          # Example environment variables
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your backend API URL:
```
REACT_APP_API_URL=http://localhost:5000
```

## Running the Application

### Development Mode
```bash
npm start
```

The application will start on `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## Technologies Used

- **React 18**: UI library
- **React Router v6**: Navigation and routing
- **Redux Toolkit**: State management
- **Axios**: HTTP client
- **Tailwind CSS**: Styling
- **JWT Decode**: Token handling
- **React Toastify**: Notifications

## API Integration

The frontend connects to the backend API endpoints:

- `GET /products` - Get all products
- `GET /products/:id` - Get product details
- `GET /blogs` - Get all blogs
- `GET /blogs/:id` - Get blog details
- `GET /Review` - Get customer reviews
- `POST /signup` - User registration
- `POST /signin` - User login
- `POST /forgot-password` - Password reset
- `POST /confirmcode` - Verify reset code

## Features Description

### Home Page
- Featured products showcase
- Customer testimonials
- Special offers section
- Newsletter subscription

### Products Page
- Product filtering by category
- Price range slider
- Sorting options (price, rating, popularity)
- Product cards with quick add to cart

### Product Details
- Full product information
- Customer reviews and ratings
- Stock availability
- Quantity selector
- Related products

### Shopping Cart
- Add/remove items
- Quantity management
- Real-time total calculation
- Shipping cost calculation
- Proceed to checkout

### Checkout
- Shipping information form
- Payment method selection
- Order summary
- Order placement

### Authentication
- User registration with validation
- Secure login
- Password reset functionality
- Profile management

### Blog Section
- Browse furniture tips and trends
- Search functionality
- Comment on posts
- Date and author information

## Styling

The project uses Tailwind CSS with custom color configuration:

- **Primary**: `#8b5a2b` (Brown)
- **Secondary**: `#d2691e` (Chocolate)
- **Dark**: `#1a1a1a` (Dark Gray)
- **Light**: `#f5f5f5` (Light Gray)

## State Management

### Redux Slices

1. **cartSlice**: Manages shopping cart state
2. **authSlice**: Handles user authentication
3. **productsSlice**: Stores products data

## Environment Variables

Create a `.env` file with the following:

```
REACT_APP_API_URL=http://localhost:5000
```

## Development Tips

- Use Redux DevTools for state debugging
- Check browser console for API errors
- Ensure backend is running on port 5000
- Clear localStorage if issues with cart/auth

## Future Enhancements

- Wishlist functionality
- Product reviews and ratings
- Order history and tracking
- Advanced search and filtering
- Admin dashboard
- Payment gateway integration
- Email notifications
- Product recommendations

## Support

For issues or questions, please contact the development team.

---

Built with ❤️ for FurniPro
