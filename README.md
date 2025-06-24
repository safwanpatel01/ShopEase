# ShopEase
# ShopEase - E-commerce Application

A modern e-commerce application built with React, Node.js, and MongoDB featuring comprehensive user authentication and profile management.

## Features

### Authentication & User Management
- **User Registration & Login**: Secure user registration and login with JWT tokens
- **Profile Management**: Complete user profile with editable information
- **Password Management**: Secure password change functionality
- **Order History**: View and track order history
- **User Preferences**: Manage email notifications and account settings
- **Protected Routes**: Secure access to user-specific pages

### Shopping Features
- **Product Catalog**: Browse products by categories
- **Product Details**: Detailed product information with reviews
- **Shopping Cart**: Add/remove items and manage quantities
- **Wishlist**: Save favorite products for later
- **Checkout Process**: Secure checkout with order creation

### Technical Features
- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt password encryption
- **Input Validation**: Server-side validation with express-validator
- **Error Handling**: Comprehensive error handling and user feedback
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS

## Tech Stack

### Frontend
- **React 18**: Modern React with hooks and context
- **React Router**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icons
- **Vite**: Fast build tool

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Tokens for authentication
- **Bcryptjs**: Password hashing
- **Express-validator**: Input validation

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn**

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd shopping-application
```

### 2. Install Dependencies

#### Frontend Dependencies
```bash
npm install
```

#### Backend Dependencies
```bash
cd server
npm install
cd ..
```

### 3. Database Setup

Make sure MongoDB is running on your system. The application will automatically connect to:
```
mongodb://localhost:27017/shopease
```

### 4. Environment Configuration

Create a `.env` file in the `server` directory:
```env
# Server Configuration
PORT=5000

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/shopease

# Environment
NODE_ENV=development
```

### 5. Import Sample Data (Optional)

To populate the database with sample products:
```bash
cd server
node importProducts.js
```

### 6. Start the Application

#### Start the Backend Server
```bash
cd server
npm run dev
```

The server will start on `http://localhost:5000`

#### Start the Frontend Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)
- `PUT /api/auth/change-password` - Change password (protected)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID

### Orders
- `GET /api/orders` - Get user orders (protected)
- `POST /api/orders` - Create new order (protected)

### Health Check
- `GET /api/health` - Server health check

## Usage

### User Registration
1. Navigate to `/register`
2. Fill in your details (name, email, password)
3. Agree to terms and conditions
4. Click "Create account"

### User Login
1. Navigate to `/login`
2. Enter your email and password
3. Click "Sign in"

### Profile Management
1. After logging in, navigate to `/profile`
2. Edit your profile information
3. Change your password if needed
4. Manage your preferences

### Shopping
1. Browse products on the home page or `/products`
2. Add items to your cart
3. View your cart at `/cart`
4. Proceed to checkout (requires login)
5. View your order history in your profile

## Security Features

- **JWT Tokens**: Secure authentication with token expiration
- **Password Hashing**: Bcrypt with salt rounds for password security
- **Input Validation**: Server-side validation for all inputs
- **Protected Routes**: Client-side route protection
- **CORS Configuration**: Proper CORS setup for API access
- **Error Handling**: Secure error messages without exposing sensitive data

## Development

### Project Structure
```
├── src/
│   ├── components/          # Reusable React components
│   ├── contexts/           # React contexts (Auth, Cart)
│   ├── pages/              # Page components
│   ├── data/               # Static data files
│   └── assets/             # Static assets
├── server/
│   ├── index.js            # Main server file
│   ├── importProducts.js   # Data import script
│   └── package.json        # Backend dependencies
├── public/                 # Public assets
└── package.json           # Frontend dependencies
```

### Available Scripts

#### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

#### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.
