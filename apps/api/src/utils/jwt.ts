import jwt from 'jsonwebtoken';
import { AuthPayload } from '../types/index';

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key_here_change_in_production';
const JWT_EXPIRY = process.env.JWT_EXPIRY || '24h';
const JWT_REFRESH_EXPIRY = process.env.JWT_REFRESH_EXPIRY || '7d';

export function generateToken(payload: AuthPayload): string {
  return jwt.sign(payload, JWT_SECRET as string, {
    expiresIn: JWT_EXPIRY as string,
  });
}

export function generateRefreshToken(payload: AuthPayload): string {
  return jwt.sign(payload, JWT_SECRET as string, {
    expiresIn: JWT_REFRESH_EXPIRY as string,
  });
}

export function verifyToken(token: string): AuthPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET as string) as AuthPayload;
    return decoded;
  } catch (error) {
    return null;
  }
}

export function decodeToken(token: string): AuthPayload | null {
  try {
    const decoded = jwt.decode(token) as AuthPayload | null;
    return decoded;
  } catch (error) {
    return null;
  }
}
