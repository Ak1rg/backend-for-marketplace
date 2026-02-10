import dotenv from 'dotenv';

dotenv.config();

export const PORT = process.env.PORT ?? '4000';
export const DATABASE_URL = process.env.DATABASE_URL ?? '';
export const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET ?? 'access_secret';
export const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET ?? 'refresh_secret';
export const BCRYPT_SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS ?? '10', 10);