import { chunkPolicy } from '../domain/chunk.mjs';
import { validateEvent } from './validate-event.mjs';

export function createIndexWorker(corpus, index) {
    return {
        apply(input) {
            const event = validateEvent(input);
            corpus.record(event);
            if (event.kind === 'delete') return;
            index.add(chunkPolicy(event));
        },
    };
}
