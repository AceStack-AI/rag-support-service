export function distinctTokens(text) {
    return [...new Set(text.toLowerCase().normalize('NFKC').match(/[\p{Letter}\p{Number}]+/gu) ?? [])];
}

export function scoreCoverage(query, tokens) {
    const targets = distinctTokens(query);
    const present = new Set(tokens);
    return targets.length ? targets.filter(token => present.has(token)).length / targets.length : 0;
}
