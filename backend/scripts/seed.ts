import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { connectDB } from '../src/config/db';
import Vehicle from '../src/models/Vehicle';
import User from '../src/models/User';
import Booking from '../src/models/Booking';
import Wishlist from '../src/models/Wishlist';

dotenv.config();

const vehicles = [
  {
    name: 'Nova GT Electric',
    type: 'Electric',
    category: 'Performance EV',
    price: 65999,
    images: [
      'https://via.placeholder.com/900x500?text=Nova+GT+Electric+1',
      'https://via.placeholder.com/900x500?text=Nova+GT+Electric+2',
      'https://via.placeholder.com/900x500?text=Nova+GT+Electric+3',
    ],
    shortDescription: 'A premium electric performance model with refined handling and all-weather confidence.',
    features: ['Long-range battery', 'Adaptive cruise control', 'Premium glass cockpit', 'Dynamic chassis control'],
    specs: {
      'Range': '340 mi',
      '0-60 mph': '3.8 sec',
      'Top Speed': '155 mph',
      'Horsepower': '520 hp',
    },
    performance: {
      'Motor': 'Dual electric motor',
      'Torque': '620 Nm',
      'Battery': '95 kWh',
      'Drive': 'AWD',
    },
    available: true,
  },
  {
    name: 'Stratus S-Line',
    type: 'Sedan',
    category: 'Luxury Sedan',
    price: 52999,
    images: [
      'https://via.placeholder.com/900x500?text=Stratus+S-Line+1',
      'https://via.placeholder.com/900x500?text=Stratus+S-Line+2',
      'https://via.placeholder.com/900x500?text=Stratus+S-Line+3',
    ],
    shortDescription: 'A sophisticated sedan with intelligent technology and chassis-tuned comfort.',
    features: ['Lane assist', 'Ambient interior lighting', 'Wireless charging', 'Premium sound system'],
    specs: {
      'Engine': '2.0L Turbo',
      'MPG': '28 city / 36 hwy',
      'Seating': '5',
      'Cargo': '15.6 cu ft',
    },
    performance: {
      'Horsepower': '280 hp',
      'Torque': '380 Nm',
      'Transmission': '8-speed automatic',
      'Drive': 'FWD',
    },
    available: true,
  },
  {
    name: 'Apex X SUV',
    type: 'SUV',
    category: 'Compact SUV',
    price: 44999,
    images: [
      'https://via.placeholder.com/900x500?text=Apex+X+SUV+1',
      'https://via.placeholder.com/900x500?text=Apex+X+SUV+2',
      'https://via.placeholder.com/900x500?text=Apex+X+SUV+3',
    ],
    shortDescription: 'A dynamic compact SUV with elegant styling and responsive all-road performance.',
    features: ['Panoramic roof', '360° camera', 'Terrain select', 'Active safety package'],
    specs: {
      'Engine': '2.0L Turbo',
      'MPG': '24 city / 30 hwy',
      'Capacity': '5',
      'Towing': '2200 lbs',
    },
    performance: {
      'Horsepower': '310 hp',
      'Torque': '400 Nm',
      'Acceleration': '5.9 sec',
      'Drive': 'AWD',
    },
    available: true,
  },
];

const seed = async () => {
  try {
    await connectDB();
    await Booking.deleteMany({});
    await Wishlist.deleteMany({});
    await Vehicle.deleteMany({});
    await User.deleteMany({});

    const defaultPassword = process.env.ADMIN_PASSWORD || 'Admin123!';
    const hashedUserPassword = await bcrypt.hash(defaultPassword, 12);

    const user = await User.create({
      name: 'Demo User',
      email: 'user@vwshowcase.local',
      password: hashedUserPassword,
      role: 'user',
    });

    const admin = await User.create({
      name: 'AutoHaus Admin',
      email: process.env.ADMIN_EMAIL || 'admin@vwshowcase.local',
      password: hashedUserPassword,
      role: 'admin',
    });

    const createdVehicles = await Vehicle.create(vehicles);
    await Wishlist.create({ user: user._id, vehicles: [createdVehicles[0]._id] });

    console.log('Seed complete!');
    process.exit(0);
  } catch (error) {
    console.error('Seed error', error);
    process.exit(1);
  }
};

seed();
