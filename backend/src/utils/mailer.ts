import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import { logger } from './logger.js';

const transporter =
  env.NODE_ENV === 'production' && env.SMTP_USER
    ? nodemailer.createTransport({
        host: env.SMTP_HOST,
        port: env.SMTP_PORT,
        auth: {
          user: env.SMTP_USER,
          pass: env.SMTP_PASS,
        },
      })
    : nodemailer.createTransport({
        jsonTransport: true,
      });

export async function sendInvitationEmail(params: {
  to: string;
  name: string;
  token: string;
  isReset?: boolean;
}): Promise<void> {
  const setupUrl = `${env.FRONTEND_ORIGIN}/setup-account?token=${params.token}`;
  const subject = params.isReset
    ? 'FillCarts Admin — Reset Your Password'
    : 'FillCarts Admin — Set Up Your Account';

  const info = await transporter.sendMail({
    from: env.MAIL_FROM,
    to: params.to,
    subject,
    text: `Hello ${params.name},\n\nUse the link below to ${
      params.isReset ? 'reset your password' : 'set up your admin account'
    } (expires in 48 hours):\n${setupUrl}\n`,
  });

  if (env.NODE_ENV !== 'production') {
    logger.info(
      { to: params.to, subject, messageId: info.messageId },
      'Mock invitation email dispatched'
    );
  }
}
