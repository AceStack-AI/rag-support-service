const key = entry => [entry.documentId, entry.revision, entry.sectionId].join('@');

export function evaluate(service, fixtures) {
    const cases = fixtures.map(({ id, query, audience, expected }) => {
        const response = service.answer(query, audience);
        const hits = new Set(response.citations.map(key));
        const gold = new Set(expected.map(key));
        const correct = [...hits].filter(hit => gold.has(hit)).length;
        return {
            id,
            precision: hits.size ? correct / hits.size : Number(!gold.size),
            recall: gold.size ? correct / gold.size : Number(!hits.size),
            citations: response.citations,
        };
    });
    const average = property => cases.length ? cases.reduce((sum,row) => sum + row[property],0) / cases.length : null;
    return { precision:average('precision'), recall:average('recall'), cases };
}
