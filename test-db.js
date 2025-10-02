require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');

async function testDatabase() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB successfully!');
    
    // Test MenuItem collection
    const MenuItem = mongoose.model('MenuItem', new mongoose.Schema({
      name: String,
      description: String,
      price: Number,
      category: String,
      imageUrl: String
    }, { timestamps: true }));
    
    const menuCount = await MenuItem.countDocuments();
    console.log(`📋 Menu items in database: ${menuCount}`);
    
    // Test Admin collection
    const Admin = mongoose.model('Admin', new mongoose.Schema({
      email: String,
      password: String,
      name: String
    }, { timestamps: true }));
    
    const adminCount = await Admin.countDocuments();
    console.log(`👤 Admin users in database: ${adminCount}`);
    
    // Test Order collection
    const Order = mongoose.model('Order', new mongoose.Schema({
      tableNumber: Number,
      items: [{
        itemId: String,
        name: String,
        price: Number,
        quantity: Number
      }],
      totalAmount: Number,
      status: String
    }, { timestamps: true }));
    
    const orderCount = await Order.countDocuments();
    console.log(`📦 Orders in database: ${orderCount}`);
    
    console.log('✅ Database test completed successfully!');
    
  } catch (error) {
    console.error('❌ Database test failed:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

testDatabase();
