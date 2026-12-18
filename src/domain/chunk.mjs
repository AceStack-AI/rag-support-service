import { distinctTokens } from './tokenize.mjs';

export function chunkPolicy(policy) {
    return policy.sections.map(section => ({
        id: `${policy.id}@${policy.revision}:${section.id}`,
        documentId: policy.id,
        revision: policy.revision,
        heading: section.heading,
        sectionId: section.id,
        text: section.text,
        tokens: distinctTokens(section.heading + ' ' + section.text),
    }));
}
