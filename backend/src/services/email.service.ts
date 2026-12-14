import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import { logger } from '../lib/logger.js';

const enabled = Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS);

const transporter = enabled
  ? nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_PORT === 465,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    })
  : null;

export async function sendEnquiryNotification(payload: {
  parentName: string;
  email: string;
  phoneLast4: string;
  studentName: string;
  classApplying: string;
  message: string;
}) {
  if (!transporter) {
    logger.info('Email disabled (no SMTP configured). Enquiry stored only.');
    return;
  }
  await transporter.sendMail({
    from: env.MAIL_FROM,
    to: env.MAIL_TO,
    subject: `New enquiry from ${payload.parentName}`,
    text: [
      `Parent: ${payload.parentName}`,
      `Email: ${payload.email}`,
      `Phone (last 4): ****${payload.phoneLast4}`,
      `Student: ${payload.studentName}`,
      `Class: ${payload.classApplying}`,
      `Message: ${payload.message || '(none)'}`,
    ].join('\n'),
  });
}