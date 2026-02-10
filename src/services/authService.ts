import bcrypt from 'bcrypt';
import { BCRYPT_SALT_ROUNDS } from '../config';
import { findUserByEmail, createUser } from './userService';
import { generateAccessToken, generateRefreshToken, saveRefreshToken, deleteRefreshToken, findRefreshToken } from './tokenService';
import jwt from 'jsonwebtoken';
import { REFRESH_TOKEN_SECRET } from '../config';
import { ApiError } from '../utils/errors';

export const register = async (email: string, password: string, name: string) => {
  const existing = await findUserByEmail(email);
  if (existing) {
    throw new ApiError('User with this email already exists', 400);
  }

  const saltRounds = Number.isFinite(BCRYPT_SALT_ROUNDS) ? BCRYPT_SALT_ROUNDS : 10;
  const hashed = await bcrypt.hash(password, saltRounds);
  const user = await createUser(email, hashed, name);
  return { id: user.id, email: user.email, name: user.name };
};

export const login = async (email: string, password: string) => {
  const user = await findUserByEmail(email);
  if (!user) throw new ApiError('Invalid email or password', 401);

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new ApiError('Invalid email or password', 401);

  const payload = { id: user.id, email: user.email, name: user.name };

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  // Save refresh token
  await saveRefreshToken(user.id, refreshToken);

  return { accessToken, refreshToken };
};

export const refreshAccessToken = async (token: string) => {
  if (!token) throw new ApiError('Refresh token required', 400);

  const stored = await findRefreshToken(token);
  if (!stored) throw new ApiError('Invalid refresh token', 401);

  try {
    const payload = jwt.verify(token, REFRESH_TOKEN_SECRET) as any;
    const newAccessToken = generateAccessToken({ id: payload.id, email: payload.email, name: payload.name });
    return { accessToken: newAccessToken };
  } catch (err) {
    // Token invalid or expired -> remove from db
    await deleteRefreshToken(token);
    throw new ApiError('Refresh token expired or invalid', 401);
  }
};

