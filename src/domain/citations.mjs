export function renderAnswer(ranked) {
    if (!ranked.length) return { state:'no_evidence', answer:'No matching policy section was found.', citations:[] };
    return {
        state: 'answer',
        answer: ranked.map(entry => entry.text).join(' '),
        citations: ranked.map(({ documentId, revision, sectionId, heading }) =>
            ({ documentId, revision, sectionId, heading })),
    };
}
