import jwt from 'jsonwebtoken';
import { addDays } from 'date-fns';
import prisma from '../config/db';
import { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } from '../config/index';

export const generateAccessToken = (payload: object) => {
  // 15 minutes
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, { expiresIn: '15m' });
};

export const generateRefreshToken = (payload: object) => {
  // 30 days
  return jwt.sign(payload, REFRESH_TOKEN_SECRET, { expiresIn: '30d' });
};

export const saveRefreshToken = async (userId: string, token: string) => {
  const expiry = addDays(new Date(), 30); // 30 days from now
  return prisma.refreshToken.create({
    data: {
      token,
      expiresAt: expiry,
      userId
    }
  });
};

export const deleteRefreshToken = async (token: string) => {
  return prisma.refreshToken.deleteMany({ where: { token } });
};

export const findRefreshToken = async (token: string) => {
  return prisma.refreshToken.findUnique({ where: { token } });
};