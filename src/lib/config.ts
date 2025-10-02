export const config = {
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant-app',
  },
  nextauth: {
    url: process.env.NEXTAUTH_URL || 'http://localhost:3000',
    secret: process.env.NEXTAUTH_SECRET || 'your-secret-key-here-change-in-production',
  },
  admin: {
    email: process.env.ADMIN_EMAIL || 'admin@foodie',
    password: process.env.ADMIN_PASSWORD || 'foodie123',
    name: process.env.ADMIN_NAME || 'Foodie Hub Admin',
  },
  bill: {
    taxRate: 0.08, // 8% tax
    serviceChargeRate: 0.10, // 10% service charge
  }
};
