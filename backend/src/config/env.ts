import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().min(1).default('postgresql://postgres:postgres@localhost:5432/fillcarts_admin?schema=public'),
  FRONTEND_ORIGIN: z.string().default('http://localhost:5173'),
  JWT_ACCESS_SECRET: z.string().min(16).default('dev-access-secret-change-in-production'),
  JWT_REFRESH_SECRET: z.string().min(16).default('dev-refresh-secret-change-in-production'),
  JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
  SMTP_HOST: z.string().default('localhost'),
  SMTP_PORT: z.coerce.number().default(1025),
  SMTP_USER: z.string().optional().default(''),
  SMTP_PASS: z.string().optional().default(''),
  MAIL_FROM: z.string().default('FillCarts Admin <no-reply@fillcarts.com>'),
  SEED_SUPER_ADMIN_EMAIL: z.string().email().default('super@fillcarts.com'),
  SEED_SUPER_ADMIN_PASSWORD: z.string().min(8).default('SuperAdmin@123'),
});

export const env = envSchema.parse(process.env);
