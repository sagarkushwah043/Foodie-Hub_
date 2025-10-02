import { config } from 'dotenv';
import { resolve } from 'path';

// Load environment variables
config({ path: resolve(process.cwd(), '.env.local') });

import connectDB from './mongodb';
import MenuItem from './models/MenuItem';
import Admin from './models/Admin';
import { config as appConfig } from './config';

// Base sample items (existing defaults)
const sampleMenuItems = [
  {
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce with parmesan cheese, croutons, and our signature caesar dressing',
    price: 12.99,
    category: 'salads',
    imageUrl: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop'
  },
  {
    name: 'Chicken Wings',
    description: 'Crispy chicken wings with your choice of buffalo, BBQ, or honey garlic sauce',
    price: 14.99,
    category: 'appetizers',
    imageUrl: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop'
  },
  {
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon grilled to perfection, served with seasonal vegetables and rice',
    price: 24.99,
    category: 'mains',
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop'
  },
  {
    name: ' Burger',
    description: 'Juicy  patty with lettuce, tomato, onion, and our special sauce on a brioche bun',
    price: 16.99,
    category: 'mains',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop'
  },
  {
    name: 'Chocolate Cake',
    description: 'Rich chocolate cake with chocolate ganache and fresh berries',
    price: 8.99,
    category: 'desserts',
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop'
  },
  {
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed orange juice, served chilled',
    price: 4.99,
    category: 'beverages',
    imageUrl: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop'
  },
  {
    name: 'Tomato Soup',
    description: 'Creamy tomato soup with fresh basil and croutons',
    price: 9.99,
    category: 'soups',
    imageUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop'
  },
  {
    name: 'Pasta Carbonara',
    description: 'Classic Italian pasta with eggs, cheese, pancetta, and black pepper',
    price: 18.99,
    category: 'mains',
    imageUrl: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop'
  }
];

// Indian cuisine additions (will be added without removing existing data)
const indianMenuItems = [
  // Indian cuisine additions
  {
    name: 'Butter Chicken',
    description: 'Tender chicken simmered in a creamy tomato and butter sauce',
    price: 19.99,
    category: 'mains',
     imageUrl: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop'
  },
  {
    name: 'Paneer Tikka',
    description: 'Marinated cottage cheese grilled with peppers and onions',
    price: 14.99,
    category: 'appetizers',
    imageUrl: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop'
  },
  {
    name: 'Chicken Biryani',
    description: 'Fragrant basmati rice cooked with spiced chicken and herbs',
    price: 17.99,
    category: 'mains',
    imageUrl: 'https://images.unsplash.com/photo-1617692855027-8a4b1c2c3c3a?w=400&h=300&fit=crop'
  },
  {
    name: 'Masala Dosa',
    description: 'Crispy rice crepe filled with spiced potato masala, served with chutneys',
    price: 12.49,
    category: 'mains',
    imageUrl: 'https://images.unsplash.com/photo-1627308594190-a057cd4bfac8?w=400&h=300&fit=crop'
  },
  {
    name: 'Samosa',
    description: 'Crispy pastry filled with spiced potatoes and peas',
    price: 6.99,
    category: 'appetizers',
    imageUrl: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop'
  },
  {
    name: 'Gulab Jamun',
    description: 'Sweet milk-solid dumplings soaked in rose-cardamom syrup',
    price: 5.99,
    category: 'desserts',
    imageUrl: 'https://images.unsplash.com/photo-1627812812211-8cd0ad2d7f8b?w=400&h=300&fit=crop'
  },
  {
    name: 'Sweet Lassi',
    description: 'Refreshing yogurt-based drink, lightly sweetened',
    price: 4.49,
    category: 'beverages',
    imageUrl: 'https://images.unsplash.com/photo-1535914254981-b5012eebbd15?w=400&h=300&fit=crop'
  },
  {
    name: 'Garlic Naan',
    description: 'Soft tandoor-baked flatbread brushed with garlic butter',
    price: 3.99,
    category: 'mains',
    imageUrl: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop'
  },
  {
    name: 'Chole Bhature',
    description: 'Spiced chickpea curry served with fluffy fried bread',
    price: 13.99,
    category: 'mains',
    imageUrl: 'https://images.unsplash.com/photo-1668236543099-76673f2ed85f?w=400&h=300&fit=crop'
  },
  {
    name: 'Palak Paneer',
    description: 'Cottage cheese cubes in smooth spinach gravy with spices',
    price: 15.49,
    category: 'mains',
    imageUrl: 'https://images.unsplash.com/photo-1630364290229-2520a7faabbb?w=400&h=300&fit=crop'
  },
  {
    name: 'Rasmalai',
    description: 'Soft paneer patties soaked in saffron-flavored sweet milk',
    price: 6.49,
    category: 'desserts',
    imageUrl: 'https://prashantcorner.com/cdn/shop/files/RasmalaiSR-2.png?v=1720595089&width=1946'
  },
  {
    name: 'Masala Chai',
    description: 'Indian spiced milk tea with ginger, cardamom, and cloves',
    price: 2.99,
    category: 'beverages',
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop'
  }
];

export async function seedDatabase() {
  try {
    await connectDB();
    
    // Do NOT remove existing data. Only add missing ones.
    // Ensure base sample items exist
    const existingNames = new Set((await MenuItem.find({}, 'name')).map(d => d.name));
    const baseToInsert = sampleMenuItems.filter(item => !existingNames.has(item.name));
    if (baseToInsert.length > 0) {
      await MenuItem.insertMany(baseToInsert, { ordered: false });
    }

    // Add Indian items without duplicating by name
    const existingNamesAfterBase = new Set((await MenuItem.find({}, 'name')).map(d => d.name));
    const indianToInsert = indianMenuItems.filter(item => !existingNamesAfterBase.has(item.name));
    if (indianToInsert.length > 0) {
      await MenuItem.insertMany(indianToInsert, { ordered: false });
    }

    // Ensure admin exists and password is hashed/reset to configured value
    const existingAdmin = await Admin.findOne({ email: appConfig.admin.email });
    if (!existingAdmin) {
      const admin = new Admin({
        email: appConfig.admin.email,
        password: appConfig.admin.password,
        name: appConfig.admin.name,
      });
      await admin.save();
    } else {
      // Reset password to configured value to avoid mismatches from previous upserts
      existingAdmin.password = appConfig.admin.password;
      existingAdmin.email = appConfig.admin.email;
      existingAdmin.name = appConfig.admin.name || existingAdmin.name;
      await existingAdmin.save(); // triggers pre-save hook to hash
    }
    
    console.log('Database seeded successfully!');
    console.log(`Ensured base items: +${baseToInsert.length}, Indian items added: +${indianToInsert.length}`);
    console.log(`Ensured admin user exists: ${appConfig.admin.email}`);
    
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

// Run if called directly
if (require.main === module) {
  seedDatabase().then(() => process.exit(0));
}
