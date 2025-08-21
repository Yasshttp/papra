import type { RouteDefinitionContext } from './server.types';
import { registerConfigRoutes } from '../config/config.routes';
import { registerDocumentActivityRoutes } from '../documents/document-activity/document-activity.routes';
import { registerDocumentsRoutes } from '../documents/documents.routes';
import { registerOrganizationsRoutes } from '../organizations/organizations.routes';
import { registerTaggingRulesRoutes } from '../tagging-rules/tagging-rules.routes';
import { registerTagsRoutes } from '../tags/tags.routes';
import { registerUsersRoutes } from '../users/users.routes';
import { registerAuthRoutes } from './auth/auth.routes';
import { registerHealthCheckRoutes } from './health-check/health-check.routes';

export function registerRoutes(context: RouteDefinitionContext) {
  registerAuthRoutes(context);
  registerConfigRoutes(context);
  registerHealthCheckRoutes(context);
  registerUsersRoutes(context);
  registerOrganizationsRoutes(context);
  registerDocumentsRoutes(context);
  registerTagsRoutes(context);
  registerTaggingRulesRoutes(context);
  registerDocumentActivityRoutes(context);
}
