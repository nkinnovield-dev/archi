import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET) as { email: string; role: string };
  } catch (error) {
    return null;
  }
}

export function getTokenFromRequest(request: NextRequest) {
  return request.cookies.get('admin-token')?.value;
}

export function requireAuth(request: NextRequest) {
  const token = getTokenFromRequest(request);
  
  if (!token) {
    return { error: 'No token provided', status: 401 };
  }

  const user = verifyToken(token);
  
  if (!user || user.role !== 'admin') {
    return { error: 'Unauthorized', status: 401 };
  }

  return { user };
}