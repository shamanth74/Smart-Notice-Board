import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+(\.[^\s@]+)?$/, 'Please provide a valid email address'],
    },
    passwordHash: {
      type: String,
      required: [true, 'Password hash is required'],
    },
    role: {
      type: String,
      default: 'admin',
      enum: ['admin', 'user'],
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Instance method to verify password
 * @param {string} plainPassword - Plain text password to verify
 * @returns {Promise<boolean>} - True if password matches, false otherwise
 */
userSchema.methods.verifyPassword = async function (plainPassword) {
  try {
    return await bcrypt.compare(plainPassword, this.passwordHash);
  } catch (error) {
    throw new Error('Password verification failed');
  }
};

const User = mongoose.model('User', userSchema);

export default User;

