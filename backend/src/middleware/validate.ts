import { NextFunction, Request, Response } from 'express';
import { ZodSchema } from 'zod';
import { ApiError } from '../utils/apiError.js';

export function validate(schema: ZodSchema, source: 'body' | 'query' | 'params' = 'body') {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const parsed = schema.safeParse(req[source]);
    if (!parsed.success) {
      next(
        new ApiError(
          400,
          'VALIDATION_ERROR',
          'Request validation failed',
          parsed.error.flatten()
        )
      );
      return;
    }
    req[source] = parsed.data;
    next();
  };
}
