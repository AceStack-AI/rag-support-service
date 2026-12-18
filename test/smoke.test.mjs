import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { evaluate } from '../src/evaluation/report.mjs';
import { createPolicyService } from '../src/app/policy-service.mjs';
import { startServer } from '../src/server.mjs';
import { policy, section } from './helpers.mjs';

test('serves a public citation and hides internal content in the public audience', async context => {
    const server = startServer([
        policy('public-shipping', 1, 'public', section('parcel', 'Parcel tracking is available.')),
        policy('private-switch', 1, 'operator', section('operator', 'Operator resets are logged.')),
    ]);
    server.listen(0,'127.0.0.1');
    await once(server,'listening');
    context.after(() => new Promise(resolve => server.close(resolve)));
    const root = 'http://127.0.0.1:' + server.address().port;
    const visible = await (await fetch(root + '/answer?q=parcel')).json();
    assert.equal(visible.citations[0].documentId,'public-shipping');
    const absent = await (await fetch(root + '/answer?q=operator')).json();
    assert.equal(absent.state,'no_evidence');
    assert.equal((await fetch(root + '/answer?q=operator&audience=no-such')).status,400);
});

test('scores a valid manual answer and a supported abstention', () => {
    const service = createPolicyService([policy('delivery', 1, 'public', section('hours', 'Delivery takes two days.'))]);
    const report = evaluate(service, [
        { id:'normal', query:'delivery', audience:'public', expected:[{documentId:'delivery',revision:1,sectionId:'hours'}] },
        { id:'missing', query:'refund', audience:'public', expected:[] },
    ]);
    assert.equal(report.precision,1);
    assert.equal(report.recall,1);
});
