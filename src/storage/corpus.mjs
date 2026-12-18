export function createCorpus() {
    const policies = new Map();
    return {
        record(document) {
            const versions = policies.get(document.id) ?? new Map();
            if (versions.has(document.revision)) return;
            versions.set(document.revision, document);
            policies.set(document.id, versions);
        },
        get(id, revision) {
            return policies.get(id)?.get(revision);
        },
        latest(id) {
            return [...(policies.get(id)?.values() ?? [])].sort((left, right) => right.revision - left.revision)[0];
        },
    };
}
