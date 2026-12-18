import { isAudience } from '../domain/access.mjs';

export function validateEvent(event) {
    if (!event || typeof event.id !== 'string' || !Number.isSafeInteger(event.revision) || event.revision < 1) {
        throw new TypeError('Events need an ID and a positive integer revision.');
    }
    if (event.kind === 'delete') return event;
    if (event.kind !== 'upsert' || !isAudience(event.audience) || !Array.isArray(event.sections) || !event.sections.length) {
        throw new TypeError('An upsert needs an audience and one or more sections.');
    }
    const ids = new Set();
    for (const section of event.sections) {
        if (typeof section.id !== 'string' || typeof section.heading !== 'string' || typeof section.text !== 'string'
            || !section.text.trim() || ids.has(section.id)) throw new TypeError('Invalid or repeated section.');
        ids.add(section.id);
    }
    return event;
}
