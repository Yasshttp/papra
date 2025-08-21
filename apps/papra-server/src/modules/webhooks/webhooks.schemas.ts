import { EVENT_NAMES } from '@waraqstation/webhooks';
import { z } from 'zod';

export const webhookEventSchema = z.enum(EVENT_NAMES);
export const webhookEventListSchema = z.array(webhookEventSchema);
