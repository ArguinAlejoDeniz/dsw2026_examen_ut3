import { error } from 'console';
import { env } from '../config/env.js';
import type { NextFunction, Request, Response } from 'express';

export function notFound(req: Request, res: Response, next: NextFunction): void {
  if (env.MANTENIMIENTO === 1) {
    console.log('[notFound]', req.requestId, req.method, req.path);
  }
  next(error);
}

export class NOTFAOUNDERROR extends Error {
constructor(
  public readonly statusCode: number,
  message: string,
  public readonly code?: string,
) {
  super(message);
  this.name = 'NotFoundError';
}
}
