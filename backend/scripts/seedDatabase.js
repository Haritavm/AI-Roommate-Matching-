require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-roommate');
    console.log('MongoDB Connected for seeding');
  } catch (error) {
    console.error('Database connection error:', error.message);
    process.exit(1);
  }
};

const seedUsers = async () => {
  try {
    // Clear existing users (be careful in production!)
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Sample users data
    const sampleUsers = [
      {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        password: 'password123',
        age: 25,
        gender: 'male',
        phone: '+1234567890',
        bio: 'Software engineer looking for a clean and quiet roommate.',
        currentLocation: {
          city: 'San Francisco',
          state: 'CA',
          country: 'USA',
          coordinates: {
            latitude: 37.7749,
            longitude: -122.4194
          }
        },
        preferences: {
          budgetRange: {
            min: 1000,
            max: 2000
          },
          preferredGender: 'no-preference',
          ageRange: {
            min: 22,
            max: 35
          },
          lifestyle: {
            smokingOk: false,
            petsOk: true,
            partiesOk: false,
            cleanlinessLevel: 'very-clean',
            noiseLevel: 'quiet'
          },
          interests: ['coding', 'hiking', 'reading', 'cooking'],
          occupation: 'Software Engineer',
          moveInDate: new Date('2024-02-01')
        },
        isEmailVerified: true
      },
      {
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@example.com',
        password: 'password123',
        age: 28,
        gender: 'female',
        phone: '+1234567891',
        bio: 'Marketing professional who loves yoga and healthy living.',
        currentLocation: {
          city: 'San Francisco',
          state: 'CA',
          country: 'USA',
          coordinates: {
            latitude: 37.7749,
            longitude: -122.4194
          }
        },
        preferences: {
          budgetRange: {
            min: 1200,
            max: 2500
          },
          preferredGender: 'female',
          ageRange: {
            min: 25,
            max: 32
          },
          lifestyle: {
            smokingOk: false,
            petsOk: false,
            partiesOk: true,
            cleanlinessLevel: 'clean',
            noiseLevel: 'moderate'
          },
          interests: ['yoga', 'traveling', 'photography', 'wine tasting'],
          occupation: 'Marketing Manager',
          moveInDate: new Date('2024-01-15')
        },
        isEmailVerified: true
      },
      {
        firstName: 'Mike',
        lastName: 'Johnson',
        email: 'mike.johnson@example.com',
        password: 'password123',
        age: 30,
        gender: 'male',
        phone: '+1234567892',
        bio: 'Freelance designer with flexible schedule. Love music and art.',
        currentLocation: {
          city: 'Los Angeles',
          state: 'CA',
          country: 'USA',
          coordinates: {
            latitude: 34.0522,
            longitude: -118.2437
          }
        },
        preferences: {
          budgetRange: {
            min: 800,
            max: 1500
          },
          preferredGender: 'no-preference',
          ageRange: {
            min: 25,
            max: 40
          },
          lifestyle: {
            smokingOk: false,
            petsOk: true,
            partiesOk: true,
            cleanlinessLevel: 'moderate',
            noiseLevel: 'lively'
          },
          interests: ['music', 'art', 'gaming', 'movies'],
          occupation: 'Freelance Designer',
          moveInDate: new Date('2024-03-01')
        },
        isEmailVerified: true
      }
    ];

    // Create users
    const createdUsers = await User.create(sampleUsers);
    
    // Update profile completion status
    for (let user of createdUsers) {
      user.checkProfileComplete();
      await user.save();
    }

    console.log(`Created ${createdUsers.length} sample users`);
    console.log('Sample users:');
    createdUsers.forEach(user => {
      console.log(`- ${user.firstName} ${user.lastName} (${user.email})`);
    });

  } catch (error) {
    console.error('Error seeding users:', error);
  }
};

const runSeeder = async () => {
  await connectDB();
  await seedUsers();
  
  console.log('Database seeding completed!');
  process.exit(0);
};

// Run seeder if this file is executed directly
if (require.main === module) {
  runSeeder();
}

module.exports = { seedUsers };