import { env } from '../config/env.js';
import type { Request, Response, NextFunction } from 'express';

export function maintenance (req: Request, res: Response): void {
    if (env.MANTENIMIENTO === 1) {
      console.log('Servicio en mantenimiento', req.requestId, req.body);
    }

    res.status(503).json({
    "error": "MAINTENANCE",
    "message": "Service temporarily unavailable"
    });
  }