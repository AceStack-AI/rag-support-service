const permitted = new Map([
    ['public', new Set(['public'])],
    ['operator', new Set(['public', 'operator'])],
]);

export function canCite(audience, policy) {
    return permitted.get(audience)?.has(policy.audience) === true;
}

export function isAudience(value) {
    return permitted.has(value);
}
