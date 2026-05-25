import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Vehicle from '../models/Vehicle.js';

dotenv.config();

const vehicles = [
  {
    name: 'Tiguan',
    model: 'Tiguan 2024',
    year: 2024,
    type: 'SUV',
    price: 35000,
    engine: '2.0L TSI',
    fuel: 'Petrol',
    transmission: 'Automatic',
    horsepower: 184,
    torque: 236,
    acceleration: 8.5,
    topSpeed: 193,
    fuelEfficiency: 25.5,
    seating: 5,
    description: 'Premium mid-size SUV with advanced technology and superior comfort',
    features: ['Sunroof', 'All-wheel Drive', 'Heated Seats', 'Panoramic Display', 'Adaptive Cruise Control'],
    images: [
      'https://via.placeholder.com/600x400?text=Tiguan+Front',
      'https://via.placeholder.com/600x400?text=Tiguan+Side',
    ],
    rating: 4.5,
    reviews: 150,
    inStock: true,
  },
  {
    name: 'Jetta',
    model: 'Jetta 2024',
    year: 2024,
    type: 'Sedan',
    price: 22000,
    engine: '1.5L TSI',
    fuel: 'Petrol',
    transmission: 'Automatic',
    horsepower: 158,
    torque: 184,
    acceleration: 8.8,
    topSpeed: 187,
    fuelEfficiency: 31.2,
    seating: 5,
    description: 'Elegant sedan with dynamic performance and premium interior',
    features: ['Touchscreen Display', 'Bluetooth Connectivity', 'Rear Backup Camera', 'Climate Control'],
    images: [
      'https://via.placeholder.com/600x400?text=Jetta+Front',
      'https://via.placeholder.com/600x400?text=Jetta+Side',
    ],
    rating: 4.3,
    reviews: 120,
    inStock: true,
  },
  {
    name: 'Polo',
    model: 'Polo 2024',
    year: 2024,
    type: 'Hatchback',
    price: 18000,
    engine: '1.2L TSI',
    fuel: 'Petrol',
    transmission: 'Manual',
    horsepower: 110,
    torque: 148,
    acceleration: 9.5,
    topSpeed: 180,
    fuelEfficiency: 34.5,
    seating: 5,
    description: 'Compact and agile city car with excellent fuel efficiency',
    features: ['Infotainment System', 'Automatic Headlights', 'Front Fog Lights', 'Hill Hold Assist'],
    images: [
      'https://via.placeholder.com/600x400?text=Polo+Front',
      'https://via.placeholder.com/600x400?text=Polo+Side',
    ],
    rating: 4.2,
    reviews: 95,
    inStock: true,
  },
  {
    name: 'ID.Buzz',
    model: 'ID.Buzz 2024',
    year: 2024,
    type: 'Electric',
    price: 60000,
    engine: 'Electric Motor',
    fuel: 'Electric',
    transmission: 'Automatic',
    horsepower: 308,
    torque: 472,
    acceleration: 7.2,
    topSpeed: 160,
    fuelEfficiency: 3.8,
    seating: 7,
    description: 'Modern electric van combining iconic design with sustainable performance',
    features: ['Fast Charging', '234-mile Range', 'All-wheel Drive', 'Advanced Infotainment', 'Level 2 Autonomy'],
    images: [
      'https://via.placeholder.com/600x400?text=ID.Buzz+Front',
      'https://via.placeholder.com/600x400?text=ID.Buzz+Side',
    ],
    rating: 4.7,
    reviews: 200,
    inStock: true,
  },
  {
    name: 'Arteon',
    model: 'Arteon R 2024',
    year: 2024,
    type: 'Performance',
    price: 58000,
    engine: '2.0L TSI',
    fuel: 'Petrol',
    transmission: 'Automatic',
    horsepower: 315,
    torque: 420,
    acceleration: 5.2,
    topSpeed: 235,
    fuelEfficiency: 27.1,
    seating: 5,
    description: 'High-performance luxury sedan with aggressive styling',
    features: ['Carbon Brakes', 'Adaptive Suspension', 'Panoramic Roof', 'LED Matrix Headlights', 'Premium Audio'],
    images: [
      'https://via.placeholder.com/600x400?text=Arteon+Front',
      'https://via.placeholder.com/600x400?text=Arteon+Side',
    ],
    rating: 4.8,
    reviews: 180,
    inStock: true,
  },
  {
    name: 'ID.4',
    model: 'ID.4 Standard 2024',
    year: 2024,
    type: 'Electric',
    price: 38000,
    engine: 'Electric Motor',
    fuel: 'Electric',
    transmission: 'Automatic',
    horsepower: 201,
    torque: 315,
    acceleration: 8.5,
    topSpeed: 160,
    fuelEfficiency: 3.5,
    seating: 5,
    description: 'Spacious electric SUV with impressive range and modern technology',
    features: ['208-mile Range', 'Fast Charging', 'All-wheel Drive Option', 'Smart Interior', 'Digital Cockpit'],
    images: [
      'https://via.placeholder.com/600x400?text=ID.4+Front',
      'https://via.placeholder.com/600x400?text=ID.4+Side',
    ],
    rating: 4.6,
    reviews: 220,
    inStock: true,
  },
  {
    name: 'Passat',
    model: 'Passat 2024',
    year: 2024,
    type: 'Sedan',
    price: 28000,
    engine: '2.0L TSI',
    fuel: 'Petrol',
    transmission: 'Automatic',
    horsepower: 200,
    torque: 273,
    acceleration: 7.4,
    topSpeed: 200,
    fuelEfficiency: 29.8,
    seating: 5,
    description: 'Premium midsize sedan offering luxury and performance',
    features: ['Leather Seats', 'Panoramic Sunroof', 'Lane Keeping Assist', 'Blind Spot Monitoring'],
    images: [
      'https://via.placeholder.com/600x400?text=Passat+Front',
      'https://via.placeholder.com/600x400?text=Passat+Side',
    ],
    rating: 4.4,
    reviews: 140,
    inStock: true,
  },
  {
    name: 'Golf GTI',
    model: 'Golf GTI 2024',
    year: 2024,
    type: 'Performance',
    price: 32000,
    engine: '2.0L TSI',
    fuel: 'Petrol',
    transmission: 'Automatic',
    horsepower: 245,
    torque: 273,
    acceleration: 6.2,
    topSpeed: 217,
    fuelEfficiency: 28.5,
    seating: 5,
    description: 'Legendary sport hatchback combining everyday practicality with performance',
    features: ['Sports Suspension', 'Red Brake Calipers', 'Sport Exhaust', 'Limited Slip Differential'],
    images: [
      'https://via.placeholder.com/600x400?text=Golf+GTI+Front',
      'https://via.placeholder.com/600x400?text=Golf+GTI+Side',
    ],
    rating: 4.7,
    reviews: 175,
    inStock: true,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vw_automotive');

    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Vehicle.deleteMany({});

    console.log('Cleared existing data');

    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@vwautomotive.com',
      password: 'Admin@12345',
      role: 'admin',
    });
    await adminUser.save();

    console.log('✓ Admin user created');

    // Create regular users
    const users = [
      new User({
        name: 'John Doe',
        email: 'john@example.com',
        password: 'Password@123',
        role: 'user',
        phone: '+1234567890',
        city: 'New York',
        state: 'NY',
      }),
      new User({
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'Password@123',
        role: 'user',
        phone: '+0987654321',
        city: 'Los Angeles',
        state: 'CA',
      }),
    ];

    await User.insertMany(users);
    console.log('✓ Created 2 regular users');

    // Create vehicles
    await Vehicle.insertMany(vehicles);
    console.log(`✓ Created ${vehicles.length} vehicles`);

    console.log('\n✓ Database seeding completed successfully!');
    console.log('\nDefault Login Credentials:');
    console.log('Admin:');
    console.log('  Email: admin@vwautomotive.com');
    console.log('  Password: Admin@12345');
    console.log('\nRegular User:');
    console.log('  Email: john@example.com');
    console.log('  Password: Password@123');

    await mongoose.disconnect();
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();
