# Restaurant Ordering System

A modern, full-stack restaurant ordering system built with Next.js 15, React 19, MongoDB, and TypeScript.

## 🚀 Features

### Customer Side
- **Home Page**: Modern restaurant introduction with banner and categories
- **Menu Page**: Browse food items with filtering by category
- **Add to Cart**: Add items to cart with quantity management
- **Cart Page**: View selected items, manage quantities, and proceed to checkout
- **Checkout**: Enter table number and place orders
- **Order Confirmation**: Success page with order details

### Admin Side
- **Admin Dashboard**: Protected with NextAuth.js authentication
- **Real-time Orders**: View all orders sorted by table number and status
- **Order Management**: Update order status (Pending → Preparing → Served)
- **Bill Generation**: Calculate subtotal, tax, and service charges
- **Order Statistics**: View pending, preparing, and served order counts

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **State Management**: Redux Toolkit
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: NextAuth.js
- **Animations**: Framer Motion
- **Server Actions**: Next.js Server Actions for order placement

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/          # NextAuth.js routes
│   │   ├── menu/          # Menu CRUD operations
│   │   └── orders/        # Order CRUD operations
│   ├── admin/             # Admin dashboard pages
│   ├── menu/              # Menu page
│   ├── cart/              # Cart page
│   └── order-success/     # Order confirmation page
├── components/            # Reusable components
│   ├── Layout.tsx         # Main layout wrapper
│   ├── Navbar.tsx         # Navigation bar
│   ├── Footer.tsx         # Footer component
│   ├── MenuCard.tsx       # Menu item card
│   ├── CartItem.tsx       # Cart item component
│   ├── OrderCard.tsx      # Order management card
│   ├── ReduxProvider.tsx  # Redux store provider
│   └── SessionProvider.tsx # NextAuth session provider
├── lib/                   # Utility libraries
│   ├── models/            # Mongoose schemas
│   ├── actions/           # Server actions
│   ├── mongodb.ts         # Database connection
│   ├── auth.ts            # NextAuth configuration
│   ├── config.ts          # App configuration
│   └── seed.ts            # Database seeding
├── store/                 # Redux store
│   ├── index.ts           # Store configuration
│   ├── cartSlice.ts       # Cart state management
│   └── hooks.ts           # Typed Redux hooks
└── types/                 # TypeScript type definitions
    └── index.ts           # Shared types
```

## 🗄️ Database Schema

### MenuItem
```typescript
{
  name: string;
  description: string;
  price: number;
  category: 'appetizers' | 'mains' | 'desserts' | 'beverages' | 'soups' | 'salads';
  imageUrl: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Order
```typescript
{
  tableNumber: number;
  items: [{
    itemId: string;
    name: string;
    price: number;
    quantity: number;
  }];
  totalAmount: number;
  status: 'pending' | 'preparing' | 'served';
  createdAt: Date;
  updatedAt: Date;
}
```

### Admin
```typescript
{
  email: string;
  password: string; // Hashed with bcrypt
  name: string;
  createdAt: Date;
  updatedAt: Date;
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd restaurant-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/restaurant-app
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here
   ADMIN_EMAIL=admin@restaurant.com
   ADMIN_PASSWORD=admin123
   ADMIN_NAME=Restaurant Admin
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Seed the database**
   ```bash
   npm run seed
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔐 Admin Access

- **URL**: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
- **Email**: admin@restaurant.com
- **Password**: admin123

## 🎯 Usage Flow

### Customer Flow
1. **Browse Menu**: Visit the home page and click "View Our Menu"
2. **Add Items**: Click "Add to Cart" on desired items
3. **Review Cart**: Click the cart icon in the navbar to review items
4. **Checkout**: Click "Proceed to Checkout" and enter table number
5. **Place Order**: Click "Place Order" to confirm

### Admin Flow
1. **Login**: Go to `/admin/login` and sign in with admin credentials
2. **View Orders**: See all orders in real-time on the dashboard
3. **Update Status**: Click "Mark as Preparing" or "Mark as Served"
4. **Generate Bill**: Click "View Bill" to see detailed pricing

## 🎨 Features Highlights

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Real-time Updates**: Orders refresh automatically every 5 seconds
- **Smooth Animations**: Framer Motion for enhanced user experience
- **Type Safety**: Full TypeScript implementation
- **State Management**: Redux Toolkit for cart management
- **Server Actions**: Next.js Server Actions for order placement
- **Authentication**: Secure admin authentication with NextAuth.js
- **Bill Calculation**: Automatic tax and service charge calculation

## 🧪 API Endpoints

### Menu
- `GET /api/menu` - Get all menu items
- `POST /api/menu` - Create new menu item
- `GET /api/menu/[id]` - Get specific menu item
- `PUT /api/menu/[id]` - Update menu item
- `DELETE /api/menu/[id]` - Delete menu item

### Orders
- `GET /api/orders` - Get all orders
- `POST /api/orders` - Create new order
- `GET /api/orders/[id]` - Get specific order
- `PUT /api/orders/[id]` - Update order

### Authentication
- `GET /api/auth/[...nextauth]` - NextAuth.js endpoints

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms
- **Netlify**: Use Next.js build output
- **Railway**: Deploy with MongoDB Atlas
- **DigitalOcean**: Use App Platform

## 🔧 Customization

### Adding New Menu Categories
1. Update the `category` enum in `src/lib/models/MenuItem.ts`
2. Add the new category to the filter in `src/app/menu/page.tsx`

### Modifying Bill Calculation
Update the rates in `src/lib/config.ts`:
```typescript
bill: {
  taxRate: 0.08, // 8% tax
  serviceChargeRate: 0.10, // 10% service charge
}
```

### Styling Changes
All styles use Tailwind CSS classes. Modify components in the `src/components/` directory.

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support, email support@restaurant.com or create an issue in the repository.

---

**Built with ❤️ using Next.js 15, React 19, and modern web technologies.**