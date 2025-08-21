import type { RuntimePublicConfig } from './config';
import { apiClient } from '../shared/http/api-client';

export async function fetchPublicConfig() {
  const response = await apiClient<{ config: RuntimePublicConfig }>({
    path: '/api/config',
    method: 'GET',
  });

  return { config: response.config };
}
