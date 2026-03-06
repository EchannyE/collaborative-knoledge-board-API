import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';

const SALT_ROUNDS = 12;

const generateTokens = (userId) => {
  const accessToken = jwt.sign({ id: userId }, process.env.accessTokenSecret, {
    expiresIn: process.env.JWT_EXPIRES_IN,
    algorithm: 'HS256',
  });
  const refreshToken = jwt.sign({ id: userId }, process.env.refreshTokenSecret, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
    algorithm: 'HS256',
  });
  return { accessToken, refreshToken };
};

export const register = async ({ name, email, password }) => {
  const existing = await User.findOne({ where: { email } });
  if (existing) {
    const error = new Error('Email already in use');
    error.statusCode = 409;
    throw error;
  }

  const hashed = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ name, email, password: hashed });

  const { accessToken, refreshToken } = generateTokens(user.id);
  await user.update({ refreshToken });

  return { accessToken, refreshToken, user: { id: user.id, name: user.name, email: user.email } };
};

export const login = async ({ email, password }) => {
  const user = await User.findOne({ where: { email } });

  const isValid = user
    ? await bcrypt.compare(password, user.password)
    : await bcrypt.compare(password, '$2b$12$invalidhashfortimingnnnnnnnnnnnnnnnnnnnnn');

  if (!user || !isValid) {
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }

  const { accessToken, refreshToken } = generateTokens(user.id);
  await user.update({ refreshToken });

  return { accessToken, refreshToken, user: { id: user.id, name: user.name, email: user.email } };
};

export const refresh = async (token) => {
  if (!token) {
    const error = new Error('Refresh token required');
    error.statusCode = 401;
    throw error;
  }

  const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  const user = await User.findByPk(decoded.id);

  if (!user || user.refreshToken !== token) {
    const error = new Error('Invalid refresh token');
    error.statusCode = 403;
    throw error;
  }

  const { accessToken, refreshToken } = generateTokens(user.id);
  await user.update({ refreshToken });

  return { accessToken, refreshToken };
};

export const logout = async (userId) => {
  await User.update({ refreshToken: null }, { where: { id: userId } });
};