import { createCorpus } from '../storage/corpus.mjs';
import { createIndex } from '../storage/index.mjs';
import { createIndexWorker } from './index-worker.mjs';
import { retrieve } from '../domain/retrieve.mjs';
import { renderAnswer } from '../domain/citations.mjs';
import { isAudience } from '../domain/access.mjs';

export function createPolicyService(events) {
    const corpus = createCorpus();
    const index = createIndex();
    const worker = createIndexWorker(corpus, index);
    events.forEach(event => worker.apply(event));
    return {
        answer(query, audience) {
            if (typeof query !== 'string' || query.length > 250 || !isAudience(audience)) {
                throw new TypeError('Provide a query of at most 250 characters and an audience.');
            }
            return renderAnswer(retrieve(index, corpus, query, audience));
        },
        applyEvent(event) { worker.apply(event); },
        report() { return { indexedSections: index.search().length }; },
    };
}
