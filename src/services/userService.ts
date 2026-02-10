import prisma from '../config/db';
import { ApiError } from '../utils/errors';

export const findUserByEmail = async (email: string) => {
  return prisma.user.findUnique({ where: { email } });
};

export const createUser = async (email: string, hashedPassword: string, name: string) => {
  try {
    return prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name
      }
    });
  } catch (err: any) {
    // handle unique constraint
    if (err?.code === 'P2002') {
      throw new ApiError('User with this email already exists', 400);
    }
    throw err;
  }
};

export const findUserById = async (id: string) => {
  return prisma.user.findUnique({ where: { id } });
};