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

## Challenge · Keep answers tied to current policy evidence

An answer can cite a retired revision when the old vocabulary matches a query better. Check the retrieval sequence against the corpus history. Cite only supported sections of active revisions that the current audience can read. Keep citations tied to the exact section that contributes text. If the query only matches retired material, report that you have no evidence. Preserve valid multi-source answers and give a fixture comparison that explains your change.
