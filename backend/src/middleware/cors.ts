import { Request, Response, NextFunction } from 'express';

// INTENTIONAL: Permissive CORS configuration allows any origin
// This allows requests from any domain, exposing the API to CSRF and unauthorized access
export const permissiveCorsMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // INTENTIONAL: Access-Control-Allow-Origin: * allows all origins
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
};
