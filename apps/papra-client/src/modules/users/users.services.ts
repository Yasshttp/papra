import type { UserMe } from './users.types';
import { apiClient } from '../shared/http/api-client';
import { coerceDates } from '../shared/http/http-client.models';

export async function fetchCurrentUser() {
  const response = await apiClient<{ user: UserMe }>({
    path: '/api/users/me',
    method: 'GET',
  });

  return {
    user: coerceDates(response.user),
  };
}

export async function updateCurrentUser({ name, email }: { name: string; email: string }) {
  const response = await apiClient<{ user: UserMe }>({
    path: '/api/users/me',
    method: 'PUT',
    body: { name, email },
  });

  return {
    user: coerceDates(response.user),
  };
}
