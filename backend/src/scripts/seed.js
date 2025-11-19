import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Notice from '../models/Notice.js';

// Load environment variables
dotenv.config();

/**
 * Seed script to populate database with initial data
 */
const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Notice.deleteMany({});

    // Create admin user
    console.log('Creating admin user...');
    const passwordHash = await bcrypt.hash('password123', 10);
    const adminUser = await User.create({
      email: 'admin@local',
      passwordHash,
      role: 'admin',
    });
    console.log(`Admin user created: ${adminUser.email}`);

    // Create sample notices
    console.log('Creating sample notices...');
    const now = new Date();
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const nextWeek = new Date(now);
    nextWeek.setDate(nextWeek.getDate() + 7);
    
    const lastWeek = new Date(now);
    lastWeek.setDate(lastWeek.getDate() - 7);
    
    const lastMonth = new Date(now);
    lastMonth.setMonth(lastMonth.getMonth() - 1);

    const notices = [
      // Pinned active notice
      {
        title: 'Welcome to Smart Notice Board',
        description: 'This is a pinned notice that is currently active. It will remain visible until the end date.',
        startDate: yesterday,
        endDate: nextWeek,
        pinned: true,
      },
      // Active notice (not pinned)
      {
        title: 'System Maintenance Scheduled',
        description: 'Regular maintenance will be performed this weekend. Services may be temporarily unavailable.',
        startDate: now,
        endDate: nextWeek,
        pinned: false,
      },
      // Active notice with no end date
      {
        title: 'General Guidelines',
        description: 'Please follow all community guidelines when posting notices. Be respectful and professional.',
        startDate: lastWeek,
        endDate: null,
        pinned: false,
      },
      // Expired notice
      {
        title: 'Previous Event Announcement',
        description: 'This notice has expired and should not appear in active notices.',
        startDate: lastMonth,
        endDate: lastWeek,
        pinned: false,
      },
      // Mixed: Active but not pinned
      {
        title: 'New Feature Available',
        description: 'Check out the new features in the latest update. More improvements coming soon!',
        startDate: yesterday,
        endDate: nextWeek,
        pinned: false,
      },
      // Another pinned active notice
      {
        title: 'Important: Policy Update',
        description: 'Please review the updated policies. All users must acknowledge the changes.',
        startDate: yesterday,
        endDate: nextWeek,
        pinned: true,
      },
    ];

    const createdNotices = await Notice.insertMany(notices);
    console.log(`Created ${createdNotices.length} notices`);

    // Display summary
    console.log('\n=== Seed Summary ===');
    console.log(`Users created: 1`);
    console.log(`Notices created: ${createdNotices.length}`);
    console.log(`  - Pinned: ${createdNotices.filter(n => n.pinned).length}`);
    console.log(`  - Active: ${(await Notice.active()).length}`);
    console.log(`  - Expired: ${createdNotices.length - (await Notice.active()).length}`);

    console.log('\nSeed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

// Run seed
seedDatabase();

