import type { ConfigDefinition } from 'figue';
import { z } from 'zod';
import { booleanishSchema } from '../../../config/config.schemas';

export const smtpEmailDriverConfig = {
  host: {
    doc: 'The host of the SMTP server',
    schema: z.string().optional(),
    default: '',
    env: 'SMTP_HOST',
  },
  port: {
    doc: 'The port of the SMTP server',
    schema: z.coerce.number(),
    default: 587,
    env: 'SMTP_PORT',
  },
  user: {
    doc: 'The user of the SMTP server',
    schema: z.string().optional(),
    default: undefined,
    env: 'SMTP_USER',
  },
  password: {
    doc: 'The password of the SMTP server',
    schema: z.string().optional(),
    default: undefined,
    env: 'SMTP_PASSWORD',
  },
  secure: {
    doc: 'Whether to use a secure connection to the SMTP server',
    schema: booleanishSchema,
    default: false,
    env: 'SMTP_SECURE',
  },
} as const satisfies ConfigDefinition;
