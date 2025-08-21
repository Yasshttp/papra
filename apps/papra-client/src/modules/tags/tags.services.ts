import type { AsDto } from '../shared/http/http-client.types';
import type { Tag } from './tags.types';
import { apiClient } from '../shared/http/api-client';
import { coerceDates } from '../shared/http/http-client.models';

export async function fetchTags({ organizationId }: { organizationId: string }) {
  const response = await apiClient<{ tags: AsDto<Tag>[] }>({
    path: `/api/organizations/${organizationId}/tags`,
    method: 'GET',
  });

  return {
    tags: response.tags.map(coerceDates),
  };
}

export async function createTag({ organizationId, name, color }: { organizationId: string; name: string; color: string }) {
  const response = await apiClient<{ tag: AsDto<Tag> }>({
    path: `/api/organizations/${organizationId}/tags`,
    method: 'POST',
    body: { name, color },
  });

  return {
    tag: coerceDates(response.tag),
  };
}

export async function updateTag({ organizationId, tagId, name, color }: { organizationId: string; tagId: string; name: string; color: string }) {
  const response = await apiClient<{ tag: AsDto<Tag> }>({
    path: `/api/organizations/${organizationId}/tags/${tagId}`,
    method: 'PUT',
    body: { name, color },
  });

  return {
    tag: coerceDates(response.tag),
  };
}

export async function deleteTag({ organizationId, tagId }: { organizationId: string; tagId: string }) {
  await apiClient({
    path: `/api/organizations/${organizationId}/tags/${tagId}`,
    method: 'DELETE',
  });
}

export async function addTagToDocument({ organizationId, documentId, tagId }: { organizationId: string; documentId: string; tagId: string }) {
  await apiClient({
    path: `/api/organizations/${organizationId}/documents/${documentId}/tags`,
    method: 'POST',
    body: { tagId },
  });
}

export async function removeTagFromDocument({ organizationId, documentId, tagId }: { organizationId: string; documentId: string; tagId: string }) {
  await apiClient({
    path: `/api/organizations/${organizationId}/documents/${documentId}/tags/${tagId}`,
    method: 'DELETE',
  });
}
