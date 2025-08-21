import type { AsDto } from '../shared/http/http-client.types';
import type { Organization, OrganizationInvitation, OrganizationMember, OrganizationMemberRole } from './organizations.types';
import { apiClient } from '../shared/http/api-client';
import { coerceDates } from '../shared/http/http-client.models';

export async function inviteOrganizationMember({ organizationId, email, role }: { organizationId: string; email: string; role: OrganizationMemberRole }) {
  await apiClient({
    path: `/api/organizations/${organizationId}/members/invitations`,
    method: 'POST',
    body: { email, role },
  });
}

export async function fetchOrganizations() {
  const response = await apiClient<{ organizations: AsDto<Organization>[] }>({
    path: '/api/organizations',
    method: 'GET',
  });

  return {
    organizations: response.organizations.map(coerceDates),
  };
}

export async function createOrganization({ name }: { name: string }) {
  const response = await apiClient<{ organization: AsDto<Organization> }>({
    path: '/api/organizations',
    method: 'POST',
    body: { name },
  });

  return {
    organization: coerceDates(response.organization),
  };
}

export async function updateOrganization({ organizationId, name }: { organizationId: string; name: string }) {
  const response = await apiClient<{ organization: AsDto<Organization> }>({
    path: `/api/organizations/${organizationId}`,
    method: 'PUT',
    body: { name },
  });

  return {
    organization: coerceDates(response.organization),
  };
}

export async function fetchOrganization({ organizationId }: { organizationId: string }) {
  const response = await apiClient<{ organization: AsDto<Organization> }>({
    path: `/api/organizations/${organizationId}`,
    method: 'GET',
  });

  return {
    organization: coerceDates(response.organization),
  };
}

export async function deleteOrganization({ organizationId }: { organizationId: string }) {
  await apiClient({
    path: `/api/organizations/${organizationId}`,
    method: 'DELETE',
  });
}

export async function fetchOrganizationMembers({ organizationId }: { organizationId: string }) {
  const response = await apiClient<{ members: AsDto<OrganizationMember>[] }>({
    path: `/api/organizations/${organizationId}/members`,
    method: 'GET',
  });

  return {
    members: response.members.map(({ user, ...rest }: any) => coerceDates({ user: coerceDates(user), ...rest })),
  };
}

export async function fetchOrganizationInvitations({ organizationId }: { organizationId: string }) {
  const response = await apiClient<{ invitations: AsDto<OrganizationInvitation>[] }>({
    path: `/api/organizations/${organizationId}/members/invitations`,
    method: 'GET',
  });

  return {
    invitations: response.invitations.map(coerceDates),
  };
}

export async function removeOrganizationMember({ organizationId, memberId }: { organizationId: string; memberId: string }) {
  await apiClient({
    path: `/api/organizations/${organizationId}/members/${memberId}`,
    method: 'DELETE',
  });
}

export async function getMembership({ organizationId }: { organizationId: string }) {
  const response = await apiClient<{ member: AsDto<OrganizationMember> }>({
    path: `/api/organizations/${organizationId}/members/me`,
    method: 'GET',
  });

  return {
    member: coerceDates(response.member),
  };
}

export async function updateMembershipRole({ organizationId, memberId, role }: { organizationId: string; memberId: string; role: OrganizationMemberRole }) {
  const response = await apiClient<{ member: AsDto<OrganizationMember> }>({
    path: `/api/organizations/${organizationId}/members/${memberId}`,
    method: 'PUT',
    body: { role },
  });

  return {
    member: coerceDates(response.member),
  };
}
