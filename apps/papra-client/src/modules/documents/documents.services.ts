import type { AsDto } from '../shared/http/http-client.types';
import type { Document, DocumentActivity } from './documents.types';
import { apiClient } from '../shared/http/api-client';
import { coerceDates, getFormData } from '../shared/http/http-client.models';

export async function uploadDocument({
  file,
  organizationId,
}: {
  file: File;
  organizationId: string;
}) {
  const response = await apiClient<{ document: AsDto<Document> }>({
    method: 'POST',
    path: `/api/organizations/${organizationId}/documents`,
    body: getFormData({ file }),
  });

  return {
    document: coerceDates(response.document),
  };
}

export async function fetchOrganizationDocuments({
  organizationId,
  pageIndex,
  pageSize,
  filters,
}: {
  organizationId: string;
  pageIndex: number;
  pageSize: number;
  filters?: {
    tags?: string[];
  };
}) {
  const response = await apiClient<{ documents: AsDto<Document>[]; documentsCount: number }>({
    method: 'GET',
    path: `/api/organizations/${organizationId}/documents`,
    query: {
      pageIndex,
      pageSize,
      ...filters,
    },
  });

  return {
    documentsCount: response.documentsCount,
    documents: response.documents.map(coerceDates),
  };
}

export async function fetchOrganizationDeletedDocuments({
  organizationId,
  pageIndex,
  pageSize,
}: {
  organizationId: string;
  pageIndex: number;
  pageSize: number;
}) {
  const response = await apiClient<{ documents: AsDto<Document>[]; documentsCount: number }>({
    method: 'GET',
    path: `/api/organizations/${organizationId}/documents/deleted`,
    query: {
      pageIndex,
      pageSize,
    },
  });

  return {
    documentsCount: response.documentsCount,
    documents: response.documents.map(coerceDates),
  };
}

export async function deleteDocument({
  documentId,
  organizationId,
}: {
  documentId: string;
  organizationId: string;
}) {
  await apiClient({
    method: 'DELETE',
    path: `/api/organizations/${organizationId}/documents/${documentId}`,
  });
}

export async function restoreDocument({
  documentId,
  organizationId,
}: {
  documentId: string;
  organizationId: string;
}) {
  await apiClient({
    method: 'POST',
    path: `/api/organizations/${organizationId}/documents/${documentId}/restore`,
  });
}

export async function permanentlyDeleteDocument({
  documentId,
  organizationId,
}: {
  documentId: string;
  organizationId: string;
}) {
  await apiClient({
    method: 'DELETE',
    path: `/api/organizations/${organizationId}/documents/${documentId}/permanently`,
  });
}

export async function fetchDocument({
  documentId,
  organizationId,
}: {
  documentId: string;
  organizationId: string;
}) {
  const response = await apiClient<{ document: AsDto<Document> }>({
    method: 'GET',
    path: `/api/organizations/${organizationId}/documents/${documentId}`,
  });

  return {
    document: coerceDates(response.document),
  };
}

export async function fetchDocumentFile({
  documentId,
  organizationId,
}: {
  documentId: string;
  organizationId: string;
}) {
  const response = await apiClient<Blob>({
    method: 'GET',
    path: `/api/organizations/${organizationId}/documents/${documentId}/file`,
  });

  return response;
}

export async function searchDocuments({
  organizationId,
  query,
  pageIndex,
  pageSize,
}: {
  organizationId: string;
  query: string;
  pageIndex: number;
  pageSize: number;
}) {
  const response = await apiClient<{ documents: AsDto<Document>[]; documentsCount: number }>({
    method: 'GET',
    path: `/api/organizations/${organizationId}/documents/search`,
    query: {
      q: query,
      pageIndex,
      pageSize,
    },
  });

  return {
    documentsCount: response.documentsCount,
    documents: response.documents.map(coerceDates),
  };
}

export async function getOrganizationStats({
  organizationId,
}: {
  organizationId: string;
}) {
  const response = await apiClient<{ organizationStats: { documentsCount: number; documentsSize: number } }>({
    method: 'GET',
    path: `/api/organizations/${organizationId}/stats`,
  });

  return {
    organizationStats: response.organizationStats,
  };
}

export async function updateDocument({
  documentId,
  organizationId,
  name,
  tags,
}: {
  documentId: string;
  organizationId: string;
  name?: string;
  tags?: string[];
}) {
  const response = await apiClient<{ document: AsDto<Document> }>({
    method: 'PUT',
    path: `/api/organizations/${organizationId}/documents/${documentId}`,
    body: { name, tags },
  });

  return {
    document: coerceDates(response.document),
  };
}

export async function fetchDocumentActivities({
  documentId,
  organizationId,
}: {
  documentId: string;
  organizationId: string;
}) {
  const response = await apiClient<{ activities: AsDto<DocumentActivity>[] }>({
    method: 'GET',
    path: `/api/organizations/${organizationId}/documents/${documentId}/activities`,
  });

  return {
    activities: response.activities.map(coerceDates),
  };
}
