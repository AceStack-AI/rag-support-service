import events from '../../fixtures/index-events.json' with { type:'json' };
import fixtures from '../../fixtures/labelled-queries.json' with { type:'json' };
import { createPolicyService } from '../app/policy-service.mjs';
import { evaluate } from './report.mjs';

const service = createPolicyService(events);
console.log(JSON.stringify(evaluate(service, fixtures), null, 2));
