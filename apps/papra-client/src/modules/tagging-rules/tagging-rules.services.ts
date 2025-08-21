import type { AsDto } from '../shared/http/http-client.types';
import type { TaggingRule } from './tagging-rules.types';
import { apiClient } from '../shared/http/api-client';
import { coerceDates } from '../shared/http/http-client.models';

export async function fetchTaggingRules({ organizationId }: { organizationId: string }) {
  const response = await apiClient<{ taggingRules: AsDto<TaggingRule>[] }>({
    path: `/api/organizations/${organizationId}/tagging-rules`,
    method: 'GET',
  });

  return {
    taggingRules: response.taggingRules.map(coerceDates),
  };
}

export async function createTaggingRule({ organizationId, name, description, conditions, actions }: {
  organizationId: string;
  name: string;
  description?: string;
  conditions: TaggingRule['conditions'];
  actions: TaggingRule['actions'];
}) {
  const response = await apiClient<{ taggingRule: AsDto<TaggingRule> }>({
    path: `/api/organizations/${organizationId}/tagging-rules`,
    method: 'POST',
    body: { name, description, conditions, actions },
  });

  return {
    taggingRule: coerceDates(response.taggingRule),
  };
}

export async function updateTaggingRule({ organizationId, taggingRuleId, name, description, conditions, actions }: {
  organizationId: string;
  taggingRuleId: string;
  name: string;
  description?: string;
  conditions: TaggingRule['conditions'];
  actions: TaggingRule['actions'];
}) {
  const response = await apiClient<{ taggingRule: AsDto<TaggingRule> }>({
    path: `/api/organizations/${organizationId}/tagging-rules/${taggingRuleId}`,
    method: 'PUT',
    body: { name, description, conditions, actions },
  });

  return {
    taggingRule: coerceDates(response.taggingRule),
  };
}

export async function deleteTaggingRule({ organizationId, taggingRuleId }: { organizationId: string; taggingRuleId: string }) {
  await apiClient({
    path: `/api/organizations/${organizationId}/tagging-rules/${taggingRuleId}`,
    method: 'DELETE',
  });
}
