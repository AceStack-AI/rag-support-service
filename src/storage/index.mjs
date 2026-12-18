export function createIndex() {
    const items = [];
    return {
        add(rows) {
            items.push(...rows);
        },
        removeDocument(id) {
            for (let offset = items.length - 1; offset >= 0; offset--) {
                if (items[offset].documentId === id) items.splice(offset, 1);
            }
        },
        search() {
            return [...items];
        },
    };
}
