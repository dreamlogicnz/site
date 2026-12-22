// Smoke test only: can the preview run a small model and send back tidy JSON?
interface Env { AI: { run(model: string, input: unknown): Promise<any> }; ASSETS: { fetch(r: Request): Promise<Response> } }
const samples = [
  'hi its karen from 14 beach rd, the heat pump is leaking again water all down the wall and its on the carpet now. also can someone tell me why ive been charged twice for the last visit?? ring me after 3 im at work. thx',
  'Hey team just checking when the guys are coming back to finish the downstairs unit, you said last week. We have tenants moving in Friday. Cheers, Dean',
];
const schema = {
  type: 'object',
  properties: {
    who: { type: 'string' },
    wants: { type: 'array', items: { type: 'object', properties: { what: { type: 'string' }, team: { type: 'string', enum: ['Service', 'Accounts', 'Sales', 'Someone to ring them'] } }, required: ['what', 'team'] } },
    urgent: { type: 'boolean' }, why: { type: 'string' }, summary: { type: 'string' },
    unsure: { type: 'array', items: { type: 'string' } },
  },
  required: ['who', 'wants', 'urgent', 'why', 'summary', 'unsure'],
};
const system = 'You sort messages that arrive at a small business. Read the message and fill in the form. who: the name and any address or contact detail given, or "Not given". wants: each separate thing they want, in under ten words, and which team it goes to. urgent: true only if something will get worse today or someone could be hurt or let down by waiting. why: the reason, in under fifteen words. summary: two short sentences for the person who picks it up. unsure: things the message does not say that the person will need to ask. Use New Zealand spelling. Never invent anything that is not in the message.';
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== '/api/read') return env.ASSETS.fetch(request);
    const model = url.searchParams.get('m') || '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
    const t = Date.now();
    try {
      const out = await env.AI.run(model, { messages: [{ role: 'system', content: system }, { role: 'user', content: samples[Number(url.searchParams.get('s') || 0)] }], response_format: { type: 'json_schema', json_schema: schema }, max_tokens: 500, temperature: 0.1 });
      return Response.json({ model, ms: Date.now() - t, out }, { headers: { 'cache-control': 'no-store' } });
    } catch (e) { return Response.json({ model, ms: Date.now() - t, error: String(e) }, { status: 200, headers: { 'cache-control': 'no-store' } }); }
  },
};
