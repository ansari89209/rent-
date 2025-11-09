// File: /backend/src/seed.js
// Database seed script with sample data

import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Vendor from './models/Vendor.js';
import Vehicle from './models/Vehicle.js';
import Booking from './models/Booking.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('\n🌱 Seeding database...\n');

    // Clear existing data
    await User.deleteMany({});
    await Vendor.deleteMany({});
    await Vehicle.deleteMany({});
    await Booking.deleteMany({});

    console.log('✅ Cleared existing data');

    // Create Admin User
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'Admin@123',
      role: 'ADMIN'
    });
    console.log('✅ Created admin user');

    // Create Vendor User
    const vendorUser = await User.create({
      name: 'John Vendor',
      email: 'vendor@example.com',
      password: 'Vendor@123',
      role: 'VENDOR'
    });

    // Create Vendor Profile
    const vendor = await Vendor.create({
      user: vendorUser._id,
      businessName: 'Premium Cars Rental',
      isApproved: true
    });
    console.log('✅ Created vendor user and profile');

    // Create Regular User
    const user = await User.create({
      name: 'Jane Customer',
      email: 'user@example.com',
      password: 'User@123',
      role: 'USER'
    });
    console.log('✅ Created regular user');

    // Create Vehicles
    const vehicles = await Vehicle.create([
      {
        vendor: vendor._id,
        title: 'MG HECTOR Petrol MT',
        description: 'Spacious SUV with modern features and comfortable seating for 7 passengers. Perfect for family trips.',
        type: 'SUV',
        pricePerDay: 1600,
        image: '/assets/cars/hector.png',
        location: 'Calicut : Railway',
        registrationNumber: 'KL 01 A 1112',
        fuelType: 'Petrol',
        transmission: 'Manual',
        isAvailable: true
      },
      {
        vendor: vendor._id,
        title: 'Volkswagen AMEO',
        description: 'Compact sedan with excellent fuel efficiency and smooth driving experience. Ideal for city commutes.',
        type: 'Sedan',
        pricePerDay: 1200,
        image: '/assets/cars/ameo.png',
        location: 'Calicut : Railway',
        registrationNumber: 'KL 02 B 2222',
        fuelType: 'Diesel',
        transmission: 'Manual',
        isAvailable: true
      },
      {
        vendor: vendor._id,
        title: 'CITROEN C3',
        description: 'Stylish hatchback with bold design and advanced safety features. Great for weekend getaways.',
        type: 'Hatchback',
        pricePerDay: 1200,
        image: '/assets/cars/citroen.png',
        location: 'Calicut : Railway',
        registrationNumber: 'KL 03 B 3333',
        fuelType: 'Petrol',
        transmission: 'Manual',
        isAvailable: true
      },
      {
        vendor: vendor._id,
        title: 'Volkswagen Polo',
        description: 'Reliable and comfortable hatchback with premium interiors. Perfect for daily use.',
        type: 'Hatchback',
        pricePerDay: 1350,
        image: '/assets/cars/polo.png',
        location: 'Calicut : Railway',
        registrationNumber: 'KL 04 C 4444',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        isAvailable: true
      }
    ]);
    console.log('✅ Created 4 sample vehicles');

    // Create Sample Bookings
    const startDate = new Date();
    startDate.setDate(startDate.getDate() + 2);
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 5);

    const booking = await Booking.create({
      user: user._id,
      vehicle: vehicles[0]._id,
      vendor: vendor._id,
      startDate,
      endDate,
      totalPrice: 8000,
      status: 'confirmed',
      paymentStatus: 'paid'
    });
    console.log('✅ Created sample booking');

    console.log('\n━'.repeat(50));
    console.log('🎉 Database seeded successfully!');
    console.log('━'.repeat(50));
    console.log('\n📝 Login Credentials:\n');
    console.log('Admin:');
    console.log('  Email: admin@example.com');
    console.log('  Password: Admin@123\n');
    console.log('Vendor:');
    console.log('  Email: vendor@example.com');
    console.log('  Password: Vendor@123\n');
    console.log('User:');
    console.log('  Email: user@example.com');
    console.log('  Password: User@123\n');
    console.log('━'.repeat(50));

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
