import type { Config } from '../../config/config.types';
import type { ServerInstance } from '../server.types';
import { readFile } from 'node:fs/promises';
import { serveStatic } from '@hono/node-server/serve-static';
import { memoize } from 'lodash-es';
import { isApiRoute } from './static-assets.models';
import { createLogger } from '../../shared/logger/logger';

const logger = createLogger({ namespace: 'static-assets' });

const getIndexContent = memoize(async () => {
  try {
    const index = await readFile('../papra-client/index.html', 'utf-8');
    logger.info('Successfully loaded index.html from client root');
    return index;
  } catch (error) {
    logger.error({ error }, 'Failed to load index.html from client root');
    throw error;
  }
});

export function registerStaticAssetsRoutes({ app, config }: { app: ServerInstance; config: Config }) {
  logger.info({ servePublicDir: config.server.servePublicDir }, 'Registering static assets routes');
  
  if (!config.server.servePublicDir) {
    logger.info('Static assets serving is disabled');
    return;
  }

  app
    .use(
      '*',
      async (context, next) => {
        logger.debug({ path: context.req.path }, 'Static middleware called');
        
        if (isApiRoute({ path: context.req.path })) {
          logger.debug({ path: context.req.path }, 'Skipping static middleware for API route');
          return next();
        }

        const staticMiddleware = serveStatic({
          root: '../papra-client/public',
          // Disable index.html fallback to let the next middleware handle it
          index: `unexisting-file-${Math.random().toString(36).substring(2)}`,
        });

        return staticMiddleware(context, next);
      },
    )
    .use(
      '*',
      async (context, next) => {
        logger.debug({ path: context.req.path }, 'Index HTML middleware called');
        
        if (isApiRoute({ path: context.req.path })) {
          logger.debug({ path: context.req.path }, 'Skipping index HTML for API route');
          return next();
        }

        try {
          const indexHtmlContent = await getIndexContent();
          logger.debug({ path: context.req.path }, 'Serving index.html');
          return context.html(indexHtmlContent);
        } catch (error) {
          logger.error({ error, path: context.req.path }, 'Failed to serve index.html');
          return next();
        }
      },
    );
}
