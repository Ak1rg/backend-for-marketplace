import { Request, Response } from 'express';
import * as authService from '../services/authService';
import { ApiError } from '../utils/errors';

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({ message: 'email, password and name are required' });
    }

    const user = await authService.register(email, password, name);
    res.status(201).json({ user });
  } catch (err: any) {
    if (err instanceof ApiError) {
      res.status(err.status).json({ message: err.message });
    } else {
      console.error(err);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'email and password are required' });

    const tokens = await authService.login(email, password);
    res.json(tokens);
  } catch (err: any) {
    if (err instanceof ApiError) {
      res.status(err.status).json({ message: err.message });
    } else {
      console.error(err);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(400).json({ message: 'refreshToken is required in body' });

    const result = await authService.refreshAccessToken(refreshToken);
    res.json(result);
  } catch (err: any) {
    if (err instanceof ApiError) {
      res.status(err.status).json({ message: err.message });
    } else {
      console.error(err);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
};