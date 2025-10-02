# Quick Setup Guide

## Prerequisites
- Node.js 18+ installed
- MongoDB running (local or cloud)

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create environment file**
   Create `.env.local` in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/restaurant-app
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here-change-in-production
   ADMIN_EMAIL=admin@restaurant.com
   ADMIN_PASSWORD=admin123
   ADMIN_NAME=Restaurant Admin
   ```

3. **Seed the database**
   ```bash
   npm run seed
   ```

4. **Start the application**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Customer site: http://localhost:3000
   - Admin login: http://localhost:3000/admin/login

## Admin Credentials
- Email: admin@restaurant.com
- Password: admin123

## Test the Flow
1. Go to http://localhost:3000
2. Click "View Our Menu"
3. Add items to cart
4. Go to cart and place an order
5. Login to admin dashboard to see the order
6. Update order status

## Troubleshooting

### MongoDB Connection Issues
- Make sure MongoDB is running
- Check your MONGODB_URI in .env.local
- For MongoDB Atlas, use the connection string from your cluster

### NextAuth Issues
- Make sure NEXTAUTH_SECRET is set
- Check NEXTAUTH_URL matches your development URL

### Build Issues
- Clear .next folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
