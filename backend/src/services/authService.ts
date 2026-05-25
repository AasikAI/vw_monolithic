import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User.js';
import { HttpError } from '../middlewares/errorHandler.js';

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export const authService = {
  async register(name: string, email: string, password: string): Promise<LoginResponse> {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new HttpError('Email already registered', 400);
    }

    const user = new User({ name, email, password, role: 'user' });
    await user.save();

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    return {
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  },

  async login(email: string, password: string): Promise<LoginResponse> {
    const user = await User.findOne({ email });
    if (!user) {
      throw new HttpError('Invalid email or password', 401);
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new HttpError('Invalid email or password', 401);
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    return {
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  },

  async getUserById(userId: string): Promise<IUser> {
    const user = await User.findById(userId).select('-password');
    if (!user) {
      throw new HttpError('User not found', 404);
    }
    return user;
  },
};
