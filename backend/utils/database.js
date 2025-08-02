const mongoose = require('mongoose');

// Database utility functions

/**
 * Check if MongoDB connection is ready
 */
const isConnected = () => {
  return mongoose.connection.readyState === 1;
};

/**
 * Get database connection status
 */
const getConnectionStatus = () => {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };
  
  return {
    state: states[mongoose.connection.readyState],
    host: mongoose.connection.host,
    port: mongoose.connection.port,
    name: mongoose.connection.name
  };
};

/**
 * Gracefully close database connection
 */
const closeConnection = async () => {
  try {
    await mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error closing database connection:', error);
  }
};

/**
 * Clear all collections (use with caution!)
 */
const clearDatabase = async () => {
  try {
    const collections = mongoose.connection.collections;
    
    for (const key in collections) {
      const collection = collections[key];
      await collection.deleteMany({});
    }
    
    console.log('Database cleared');
  } catch (error) {
    console.error('Error clearing database:', error);
    throw error;
  }
};

/**
 * Get database statistics
 */
const getDatabaseStats = async () => {
  try {
    const collections = mongoose.connection.collections;
    const stats = {};
    
    for (const key in collections) {
      const collection = collections[key];
      const count = await collection.countDocuments();
      stats[key] = count;
    }
    
    return {
      collections: stats,
      totalCollections: Object.keys(stats).length,
      connectionStatus: getConnectionStatus()
    };
  } catch (error) {
    console.error('Error getting database stats:', error);
    throw error;
  }
};

/**
 * Create database indexes for better performance
 */
const createIndexes = async () => {
  try {
    const User = require('../models/User');
    
    // Create indexes that aren't automatically created by schema
    await User.collection.createIndex(
      { 'currentLocation.coordinates': '2dsphere' },
      { name: 'location_2dsphere' }
    );
    
    await User.collection.createIndex(
      { 
        'preferences.interests': 1,
        'preferences.budgetRange.min': 1,
        'preferences.budgetRange.max': 1
      },
      { name: 'matching_preferences' }
    );
    
    console.log('Database indexes created successfully');
  } catch (error) {
    console.error('Error creating indexes:', error);
    throw error;
  }
};

/**
 * Validate database connection and setup
 */
const validateSetup = async () => {
  try {
    if (!isConnected()) {
      throw new Error('Database is not connected');
    }
    
    // Test basic operations
    const User = require('../models/User');
    const testQuery = await User.findOne().limit(1);
    
    console.log('Database validation passed');
    return true;
  } catch (error) {
    console.error('Database validation failed:', error);
    return false;
  }
};

module.exports = {
  isConnected,
  getConnectionStatus,
  closeConnection,
  clearDatabase,
  getDatabaseStats,
  createIndexes,
  validateSetup
};