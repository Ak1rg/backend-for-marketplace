import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { findUserById } from '../services/userService';

export const getMe = async (req: AuthRequest, res: Response) => {
  const user = req.user;
  if (!user) return res.status(401).json({ message: 'Unauthorized' });

  // Optionally fetch fresh data from DB
  const dbUser = await findUserById(user.id);
  if (!dbUser) return res.status(404).json({ message: 'User not found' });

  res.json({ id: dbUser.id, email: dbUser.email, name: dbUser.name });
};