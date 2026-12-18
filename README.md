# RAG Support Service

This offline support service indexes synthetic policy revisions and answers with citations from the selected versions. The same adapter powers a small HTTP API and an evaluation CLI. It uses a deterministic token matcher, with no credentials, customer data or paid model.

```sh
npm ci
npm start
npm run evaluate
npm test
```

Requires Node.js 22 or newer and Git. The local server listens at `http://127.0.0.1:4194`. Request an answer by appending `/answer?q=delivery&audience=public`; check `/health` for fixture load status.

The index worker applies ordered fixture events from `fixtures/index-events.json`. It uses `src/storage/corpus.mjs` for revision history and `src/storage/index.mjs` for retrieval. `src/domain/retrieve.mjs` chooses evidence before `src/domain/citations.mjs` renders it. `src/evaluation/` replays fixed labelled cases. Run `node --test test/smoke.test.mjs` to check unrelated behavior without the selected regression test.

Open the pinned challenge from [AceStack AI](https://acestack.ai/repository-interview). Keep the existing answer and citation contracts. Submit a trace from request to cited revision, a patch, and a regression test.

## Challenge · Reconcile incremental index updates

Retries can create duplicate sections. Renamed and deleted sections can remain in the search index after the corpus changes. Apply each newer revision incrementally using the stable document ID. An identical retry and an out-of-order event must leave the current index unchanged. A newer delete acts as a tombstone. Keep unrelated documents indexed and show how the revised index affects evidence on the fixed labelled queries.
