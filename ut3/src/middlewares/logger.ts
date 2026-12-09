import type { Request, Response, NextFunction } from 'express';
import { env } from '../config/env.js';

export function logger(req: Request, res: Response, next: NextFunction): void {
  if (env.DEPURACION === 1) {
    console.log('[2] logger: entrada', req.requestId);
  }

  const start = performance.now();

  res.on('finish', () => {
    const duration = Math.round(performance.now() - start);

    const entry = {
      requestId: req.requestId,
      method: req.method,
      path: req.path,
      status: res.statusCode,
      durationMs: duration,
      timestamp: new Date().toISOString(),
    };

    if (env.DEPURACION === 1) {
      console.log(JSON.stringify(entry));
    }
  });

  next();
}