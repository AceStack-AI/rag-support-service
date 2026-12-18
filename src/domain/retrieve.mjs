import { canCite } from './access.mjs';
import { scoreCoverage } from './tokenize.mjs';

export function retrieve(index, corpus, query, audience) {
    const ranked = index.search().flatMap(hit => {
        const revision = corpus.get(hit.documentId, hit.revision);
        const current = corpus.latest(hit.documentId);
        if (!revision || !current || !canCite(audience, revision) || !canCite(audience, current)) return [];
        const score = scoreCoverage(query, hit.tokens);
        return score > 0 ? [{ ...hit, score }] : [];
    });
    return ranked.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id)).slice(0, 3);
}
