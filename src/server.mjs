import { createServer } from 'node:http';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import events from '../fixtures/index-events.json' with { type:'json' };
import { createPolicyService } from './app/policy-service.mjs';
import { httpHandler } from './web/http.mjs';

export function startServer(data = events) {
    return createServer(httpHandler(createPolicyService(data)));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
    startServer().listen(Number(process.env.SUPPORT_PORT ?? 4194), '127.0.0.1', () => {
        console.log('RAG support service listening locally.');
    });
}
