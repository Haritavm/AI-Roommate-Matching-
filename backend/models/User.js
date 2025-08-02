const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // Basic Information
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false // Don't include password in queries by default
  },
  
  // Profile Information
  age: {
    type: Number,
    min: [18, 'Must be at least 18 years old'],
    max: [100, 'Age cannot exceed 100']
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'non-binary', 'prefer-not-to-say'],
  },
  phone: {
    type: String,
    match: [/^\+?[\d\s\-\(\)]+$/, 'Please enter a valid phone number']
  },
  bio: {
    type: String,
    maxlength: [500, 'Bio cannot exceed 500 characters']
  },
  profilePicture: {
    type: String, // URL to profile picture
    default: ''
  },
  
  // Location Preferences
  currentLocation: {
    city: String,
    state: String,
    country: String,
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  
  // Roommate Preferences
  preferences: {
    budgetRange: {
      min: {
        type: Number,
        min: 0
      },
      max: {
        type: Number,
        min: 0
      }
    },
    preferredGender: {
      type: String,
      enum: ['male', 'female', 'non-binary', 'no-preference'],
      default: 'no-preference'
    },
    ageRange: {
      min: {
        type: Number,
        min: 18,
        max: 100
      },
      max: {
        type: Number,
        min: 18,
        max: 100
      }
    },
    lifestyle: {
      smokingOk: {
        type: Boolean,
        default: false
      },
      petsOk: {
        type: Boolean,
        default: false
      },
      partiesOk: {
        type: Boolean,
        default: false
      },
      cleanlinessLevel: {
        type: String,
        enum: ['very-clean', 'clean', 'moderate', 'relaxed'],
        default: 'moderate'
      },
      noiseLevel: {
        type: String,
        enum: ['very-quiet', 'quiet', 'moderate', 'lively'],
        default: 'moderate'
      }
    },
    interests: [{
      type: String,
      trim: true
    }],
    occupation: {
      type: String,
      trim: true
    },
    moveInDate: {
      type: Date
    }
  },
  
  // Account Status
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  isProfileComplete: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  
  // Verification tokens
  emailVerificationToken: String,
  passwordResetToken: String,
  passwordResetExpires: Date,
  
}, {
  timestamps: true // Adds createdAt and updatedAt fields
});

// Index for efficient queries
userSchema.index({ email: 1 });
userSchema.index({ 'currentLocation.city': 1, 'currentLocation.state': 1 });
userSchema.index({ 'preferences.budgetRange.min': 1, 'preferences.budgetRange.max': 1 });

// Hash password before saving
userSchema.pre('save', async function(next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified('password')) return next();
  
  try {
    // Hash password with cost of 12
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to check if profile is complete
userSchema.methods.checkProfileComplete = function() {
  const requiredFields = [
    this.firstName,
    this.lastName,
    this.email,
    this.age,
    this.gender,
    this.currentLocation?.city,
    this.preferences?.budgetRange?.min,
    this.preferences?.budgetRange?.max
  ];
  
  this.isProfileComplete = requiredFields.every(field => field !== undefined && field !== null && field !== '');
  return this.isProfileComplete;
};

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to get public profile (without sensitive data)
userSchema.methods.getPublicProfile = function() {
  const userObject = this.toObject();
  delete userObject.password;
  delete userObject.emailVerificationToken;
  delete userObject.passwordResetToken;
  delete userObject.passwordResetExpires;
  return userObject;
};

module.exports = mongoose.model('User', userSchema);