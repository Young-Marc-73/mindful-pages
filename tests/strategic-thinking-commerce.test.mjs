import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import Stripe from 'stripe';
import { settings, createCheckout, retrieveDownload, recordFulfillment, assertPaidSession, checkReady, ZIP_KEY, PRODUCT, RELEASE, TERMS, AccessError, storageNames, seedQaArchive, runtimeEnv } from '../netlify/lib/strategic-thinking.mjs';
import webhook from '../netlify/functions/strategic-thinking-webhook.mjs';
import {workforceBuilder} from '../src/commerce/strategicThinking.js';
const env={STRATEGIC_THINKING_ENABLED:'true',STRATEGIC_THINKING_MODE:'test',STRIPE_SECRET_KEY:'sk_test_FAKE_FOR_UNIT_TESTS_ONLY',STRATEGIC_THINKING_PRICE_ID:'price_example123',STRIPE_WEBHOOK_SECRET:'whsec_FAKE_FOR_UNIT_TESTS_ONLY',STRATEGIC_THINKING_ORIGIN:'https://test.example'};
const config=settings(env);
const zipBytes=Buffer.from('PK\x03\x04FAKE_TEST_BYTES');
const digest=createHash('sha256').update(zipBytes).digest('hex');
function paid(){return {id:'cs_test_example12345678',livemode:false,mode:'payment',status:'complete',payment_status:'paid',created:Date.now()/1000,metadata:{product:PRODUCT,release:RELEASE,terms_version:TERMS,terms_accepted:'true'},line_items:{has_more:false,data:[{price:{id:config.priceId},quantity:1}]},payment_intent:{status:'succeeded',latest_charge:{refunded:false,amount_refunded:0,disputed:false,paid:true}}};}
function dependencies(){return {config,stripe:{prices:{retrieve:async()=>({active:true,currency:'usd',unit_amount:4900,type:'one_time',livemode:false})},checkout:{sessions:{create:async data=>({url:'https://checkout.stripe.com/c/pay/test_session',input:data}),retrieve:async()=>paid()}}},orders:{setJSON:async()=>{}},store:{getMetadata:async()=>({metadata:{version:RELEASE,sha256:digest}}),get:async()=>zipBytes}};}
function request(data,origin=config.origin,type='application/json'){return new Request('https://test.example/.netlify/functions/example',{method:'POST',headers:{origin,'content-type':type},body:type==='application/json'?JSON.stringify(data):new URLSearchParams(data)});}
const expectError=(fn,status)=>assert.rejects(fn,e=>e instanceof AccessError&&e.status===status);

test('checkout stays closed when configuration is disabled or inconsistent',()=>{
 for(const changes of [{STRIPE_SECRET_KEY:''},{STRATEGIC_THINKING_PRICE_ID:''},{STRIPE_WEBHOOK_SECRET:''},{STRATEGIC_THINKING_MODE:'live'},{STRATEGIC_THINKING_ORIGIN:'https://test.example/path'},{STRATEGIC_THINKING_ORIGIN:'http://untrusted.example'}])assert.throws(()=>settings({...env,...changes}),AccessError);
 assert.equal(settings({...env,CONTEXT:'production',STRATEGIC_THINKING_MODE:'live',STRIPE_SECRET_KEY:'rk_live_FAKE_FOR_UNIT_TESTS_ONLY',STRATEGIC_THINKING_ORIGIN:'https://mindfulpages.app'}).mode,'live');
});
test('checkout rejects wrong origins and absent or stale terms acceptance',async()=>{
 await expectError(()=>createCheckout(request({acceptedTerms:true,termsVersion:TERMS},'https://evil.example'),dependencies()),403);
 for(const data of [{},{acceptedTerms:'true',termsVersion:TERMS},{acceptedTerms:true,termsVersion:'old'}])await expectError(()=>createCheckout(request(data),dependencies()),400);
});
test('checkout refuses missing file, wrong release metadata or mismatched price',async()=>{
 for(const result of [null,{metadata:{version:'old',sha256:digest}},{metadata:{version:RELEASE}}]){const d=dependencies();d.store.getMetadata=async()=>result;await expectError(()=>checkReady(d),503);}
 for(const changes of [{active:false},{currency:'eur'},{unit_amount:100},{type:'recurring'},{livemode:true}]){const d=dependencies();const base=await d.stripe.prices.retrieve();d.stripe.prices.retrieve=async()=>({...base,...changes});await expectError(()=>checkReady(d),503);}
});
test('server chooses exact one-time price and records scoped terms acceptance',async()=>{
 const d=dependencies();let input;d.stripe.checkout.sessions.create=async body=>{input=body;return {url:'https://checkout.stripe.com/c/pay/test_session'};};
 await createCheckout(request({acceptedTerms:true,termsVersion:TERMS,amount:1,priceId:'price_attacker',success_url:'https://evil.example'}),d);
 assert.match(input.integration_identifier,/^mindfulpages-strategic-[a-z]{8}$/);assert.equal(input.mode,'payment');assert.deepEqual(input.line_items,[{price:config.priceId,quantity:1}]);assert.equal(input.metadata.product,PRODUCT);assert.equal(input.metadata.terms_version,TERMS);assert.equal(input.metadata.terms_accepted,'true');assert.equal(input.success_url,'https://test.example/strategic-thinking/download?session_id={CHECKOUT_SESSION_ID}');
});
test('payment gate rejects unpaid, wrong-mode, wrong-product and unconsented sessions',()=>{
 const changes=[{payment_status:'unpaid'},{status:'open'},{livemode:true},{mode:'subscription'},{metadata:{}},{metadata:{...paid().metadata,product:'other'}},{metadata:{...paid().metadata,release:'old'}},{metadata:{...paid().metadata,terms_accepted:'false'}}];
 for(const change of changes)assert.throws(()=>assertPaidSession({...paid(),...change},config),AccessError);
});
test('payment gate rejects a different product price, excess items or wrong quantity',()=>{
 for(const line_items of [{has_more:true,data:paid().line_items.data},{has_more:false,data:[]},{has_more:false,data:[{price:{id:'price_other'},quantity:1}]},{has_more:false,data:[{price:{id:config.priceId},quantity:2}]}])assert.throws(()=>assertPaidSession({...paid(),line_items},config),AccessError);
});
test('refunds, partial refunds, disputes, failed charges and expired references lose download access',()=>{
 for(const charge of [{...paid().payment_intent.latest_charge,refunded:true},{...paid().payment_intent.latest_charge,amount_refunded:1},{...paid().payment_intent.latest_charge,disputed:true},{...paid().payment_intent.latest_charge,paid:false}])assert.throws(()=>assertPaidSession({...paid(),payment_intent:{status:'succeeded',latest_charge:charge}},config),AccessError);
 for(const payment_intent of ['pi_unexpanded',null,{status:'processing',latest_charge:paid().payment_intent.latest_charge}])assert.throws(()=>assertPaidSession({...paid(),payment_intent},config),AccessError);
 assert.throws(()=>assertPaidSession({...paid(),created:Date.now()/1000-8*86400},config),AccessError);
});
test('valid paid session receives a ZIP with private noncacheable headers',async()=>{
 const response=await retrieveDownload(request({sessionId:paid().id}),dependencies());
 assert.equal(response.headers.get('content-type'),'application/zip');assert.match(response.headers.get('cache-control'),/no-store/);assert.equal(response.headers.get('referrer-policy'),'no-referrer');assert.deepEqual(Buffer.from(await response.arrayBuffer()),zipBytes);
});
test('status verification gives no source URL or ZIP contents',async()=>{
 const response=await retrieveDownload(request({sessionId:paid().id,action:'verify'}),dependencies());assert.deepEqual(await response.json(),{ready:true,version:RELEASE});
});
test('missing or forged purchase references fail before any file read',async()=>{
 for(const id of ['',null,'cs_test_x','../../secret']){const d=dependencies();d.store.get=async()=>{throw new Error('File must not be read');};await expectError(()=>retrieveDownload(request({sessionId:id}),d),400);}
 const d=dependencies();d.stripe.checkout.sessions.retrieve=async()=>{throw {type:'StripeInvalidRequestError'};};await expectError(()=>retrieveDownload(request({sessionId:paid().id}),d),403);
});
test('file absence and integrity mismatch fail without returning bytes',async()=>{
 const missing=dependencies();missing.store.getMetadata=async()=>null;await expectError(()=>retrieveDownload(request({sessionId:paid().id}),missing),503);
 const corrupt=dependencies();corrupt.store.get=async()=>Buffer.from('corrupt');await expectError(()=>retrieveDownload(request({sessionId:paid().id}),corrupt),503);
});
test('browser download form posts bearer reference in body, not a public link',async()=>{
 const response=await retrieveDownload(request({sessionId:paid().id},config.origin,'application/x-www-form-urlencoded'),dependencies());assert.equal(response.status,200);
});
test('Stripe webhook rejects invalid signatures and accepts signed irrelevant events without side effects',async()=>{
 const oldKey=process.env.STRIPE_SECRET_KEY,oldSecret=process.env.STRIPE_WEBHOOK_SECRET;
 process.env.STRIPE_SECRET_KEY=env.STRIPE_SECRET_KEY;process.env.STRIPE_WEBHOOK_SECRET=env.STRIPE_WEBHOOK_SECRET;
 try{
  assert.equal((await webhook(new Request('https://test.example/webhook',{method:'POST',body:'{}'}))).status,400);
  const payload=JSON.stringify({id:'evt_test',object:'event',type:'payment_intent.created',data:{object:{}}});
  const signature=Stripe.webhooks.generateTestHeaderString({payload,secret:env.STRIPE_WEBHOOK_SECRET});
  assert.equal((await webhook(new Request('https://test.example/webhook',{method:'POST',headers:{'stripe-signature':signature},body:payload}))).status,200);
 }finally{if(oldKey===undefined)delete process.env.STRIPE_SECRET_KEY;else process.env.STRIPE_SECRET_KEY=oldKey;if(oldSecret===undefined)delete process.env.STRIPE_WEBHOOK_SECRET;else process.env.STRIPE_WEBHOOK_SECRET=oldSecret;}
});
test('all functions reject unsupported methods',async()=>{
 for(const file of ['checkout','download','status','webhook']){const fn=(await import(`../netlify/functions/strategic-thinking-${file}.mjs`)).default;const method=file==='status'?'POST':'GET';const response=await fn(new Request('https://test.example',{method}));assert.equal(response.status,405);}
});
test('public source does not include paid package or private keys',async()=>{
 async function walk(dir){for(const file of await readdir(dir,{withFileTypes:true})){const path=dir+'/'+file.name;if(file.isDirectory())await walk(path);else {const data=await readFile(path);
 if(file.name.toLowerCase().endsWith('.zip')){
   assert.equal(path,'public/downloads/Mindful-Pages-Chat-History-Miner.zip');
   assert.equal(createHash('sha256').update(data).digest('hex'),'73794b3df161a366c1085be553936557a2baafd654bcb975e6a809f385b6b3fa');
 }
 assert.ok(!data.includes(Buffer.from('sk_live_')),'No live key marker in public assets');}}}
 await walk('public');
 const html=await readFile('index.html','utf8');assert.ok(html.indexOf('purchaseUrl.searchParams.delete')<html.indexOf('fonts.googleapis.com'));assert.ok(html.includes('history.replaceState'));
});

test('closing new sales does not revoke valid paid delivery',async()=>{
 const d=dependencies();d.config={...config,salesOpen:false};
 await expectError(()=>checkReady(d),503);
 const response=await retrieveDownload(request({sessionId:paid().id}),d);assert.equal(response.status,200);
});
test('fulfillment records the same paid entitlement on webhook retries without duplicate side effects',async()=>{
 const d=dependencies();const records=new Map();d.orders.setJSON=async(k,v)=>records.set(k,v);const session=paid();
 await recordFulfillment(session,d);await recordFulfillment(session,d);
 assert.equal(records.size,1);const record=[...records.values()][0];assert.equal(record.downloadKey,ZIP_KEY);assert.equal(record.deliveryStatus,'authorized');assert.equal(record.sessionId,session.id);
});
test('background fulfillment can record an old paid order while direct download expiry is enforced',async()=>{
 const d=dependencies();const session={...paid(),created:Date.now()/1000-8*86400};
 await recordFulfillment(session,d,{allowExpired:true});
 await expectError(()=>recordFulfillment(session,d),403);
});
test('unpaid and mismatched orders never acquire fulfillment records',async()=>{
 const d=dependencies();d.orders.setJSON=async()=>{throw new Error('Should not record an unauthorized order');};
 await expectError(()=>recordFulfillment({...paid(),payment_status:'unpaid'},d),403);
});

test('completed, fully discounted Stripe orders with server promotion metadata authorize delivery',async()=>{
 const complimentary={...paid(),payment_status:'no_payment_required',metadata:{...paid().metadata,review_codes:'true'},currency:'usd',amount_subtotal:4900,amount_total:0,total_details:{amount_discount:4900},payment_intent:null};
 assert.doesNotThrow(()=>assertPaidSession(complimentary,config));
 const d=dependencies();d.stripe.checkout.sessions.retrieve=async()=>complimentary;
 assert.equal((await retrieveDownload(request({sessionId:complimentary.id}),d)).status,200);
});
test('paid zero-total orders without a charge require a verified full promotion',async()=>{
 const free={...paid(),payment_status:'paid',metadata:{...paid().metadata,review_codes:'true'},currency:'usd',amount_subtotal:4900,amount_total:0,total_details:{amount_discount:4900},payment_intent:null};
 const d=dependencies();d.stripe.checkout.sessions.retrieve=async()=>free;
 assert.equal((await retrieveDownload(request({sessionId:free.id}),d)).status,200);
 for(const override of [{payment_status:'unpaid'},{status:'open'},{metadata:paid().metadata},{amount_total:1},{currency:'eur'},{amount_subtotal:4800},{total_details:{amount_discount:4899}},{payment_intent:undefined}]){
  assert.throws(()=>assertPaidSession({...free,...override},config),{status:403});
 }
});
test('workforce checkout and fulfillment use their own configured release and product',async()=>{
 const d=dependencies();
 d.config=settings({...env,AI_WORKFORCE_BUILDER_ENABLED:'true',AI_WORKFORCE_BUILDER_PRICE_ID:'price_workforce123',AI_WORKFORCE_BUILDER_REVIEW_CODES:'true'},workforceBuilder);
 d.store.getMetadata=async key=>{assert.equal(key,'ai-workforce-builder-1.1.0.zip');return {metadata:{version:'1.1.0',sha256:digest}};};
 let input;d.stripe.checkout.sessions.create=async body=>{input=body;return {url:'https://checkout.stripe.com/c/pay/test_session'};};
 await createCheckout(request({acceptedTerms:true,termsVersion:workforceBuilder.termsVersion}),d);
 assert.equal(input.allow_promotion_codes,true);assert.equal(input.metadata.product,'mindful-pages-ai-workforce-builder');assert.equal(input.success_url,'https://test.example/ai-workforce-builder/download?session_id={CHECKOUT_SESSION_ID}');
 const session={...paid(),metadata:input.metadata,line_items:{has_more:false,data:[{price:{id:d.config.priceId},quantity:1}]}};
 assert.doesNotThrow(()=>assertPaidSession(session,d.config));
 assert.throws(()=>assertPaidSession(session,config),AccessError);
});
test('sandbox storage and production storage are separate and production cannot use test mode',()=>{
 assert.equal(storageNames(config).downloads,'qa-paid-downloads');
 assert.equal(storageNames(config).orders,'qa-strategic-thinking-orders');
 assert.equal(storageNames({...config,mode:'live'}).downloads,'paid-downloads');
 assert.equal(storageNames({...config,mode:'live'}).orders,'strategic-thinking-orders');
 assert.throws(()=>settings({...env,STRATEGIC_THINKING_ORIGIN:'https://mindfulpages.app'}),AccessError);
});
test('sandbox seeds only a dedicated harmless QA fixture and never seeds live storage',async()=>{
 let writes=0,entry;const store={set:async(key,bytes,options)=>{writes++;assert.equal(key,ZIP_KEY);assert.equal(options.onlyIfNew,true);assert.equal(createHash('sha256').update(bytes).digest('hex'),options.metadata.sha256);entry={metadata:options.metadata};},getMetadata:async()=>entry};
 await seedQaArchive({...config,mode:'live'},store);assert.equal(writes,0);
 await seedQaArchive(config,store);assert.equal(writes,1);assert.equal(entry.metadata.version,RELEASE);
});
test('QA configuration is isolated, cannot fall back to production secrets, and rejects production context',()=>{
 const preview={CONTEXT:'deploy-preview',DEPLOY_PRIME_URL:'https://deploy-preview-8--thriving-douhua-a6d84f.netlify.app',MP_QA_ENABLED:'true',MP_QA_ORIGIN:'https://deploy-preview-8--thriving-douhua-a6d84f.netlify.app',MP_QA_STRIPE_SECRET_KEY:env.STRIPE_SECRET_KEY,MP_QA_WEBHOOK_SECRET:env.STRIPE_WEBHOOK_SECRET,MP_QA_STRATEGIC_PRICE_ID:'price_testStrategic',MP_QA_WORKFORCE_PRICE_ID:'price_testWorkforce'};
 assert.equal(settings(preview).mode,'test');assert.equal(settings(preview,workforceBuilder).priceId,'price_testWorkforce');
 assert.throws(()=>settings({...preview,MP_QA_STRIPE_SECRET_KEY:undefined,STRIPE_SECRET_KEY:'rk_live_FAKE_FOR_UNIT_TESTS_ONLY'}),AccessError);
 assert.throws(()=>runtimeEnv({...preview,CONTEXT:'production'}),AccessError);
 assert.throws(()=>runtimeEnv({...preview,MP_QA_ORIGIN:'https://mindfulpages.app'}),AccessError);
});

test('production sales require release approval, launch day and the matching Stripe product', async t => {
  const live = {...env, CONTEXT:'production', STRATEGIC_THINKING_ORIGIN:'https://mindfulpages.app',
    STRATEGIC_THINKING_MODE:'live', STRIPE_SECRET_KEY:'sk_live_FAKE', STRATEGIC_THINKING_PRODUCT_ID:'prod_Strategic',
    STRATEGIC_THINKING_APPROVED_RELEASE:RELEASE};
  const start = Date.parse('2026-12-15T05:00:00Z');
  t.mock.method(Date, 'now', () => start - 1);
  assert.equal(settings(live).salesOpen, false);
  Date.now.mock.mockImplementation(() => start);
  assert.equal(settings(live).salesOpen, true);
  for (const change of [{STRATEGIC_THINKING_PRODUCT_ID:''},{STRATEGIC_THINKING_APPROVED_RELEASE:'1.2.1'},
    {STRATEGIC_THINKING_ENABLED:'false'},{CURRENT_DEPLOY:false}])
    assert.equal(settings({...live,...change}).salesOpen, false);
  assert.throws(()=>settings({...live,CONTEXT:'deploy-preview'}), AccessError);
  assert.throws(()=>settings({...env,CONTEXT:'production'}), AccessError);
  const d = dependencies();
  d.config = settings(live);
  d.store.getMetadata = async () => ({metadata:{version:RELEASE, sha256:'8d91145d2e2e85892a0da7507592fa81a351e03aee164b11c9b2a5808f596452'}});
  const price = {...await d.stripe.prices.retrieve(),livemode:true,product:{id:'prod_Strategic',active:true}};
  d.stripe.prices.retrieve = async () => price;
  await checkReady(d);
  d.stripe.prices.retrieve = async () => ({...price,product:{id:'prod_Strategic',active:false}});
  await expectError(()=>checkReady(d),503);
  d.stripe.prices.retrieve = async () => ({...price,product:{id:'prod_Workforce',active:true}});
  await expectError(()=>checkReady(d),503);
  d.stripe.prices.retrieve = async () => price;
  d.store.getMetadata = async () => ({metadata:{version:RELEASE, sha256:digest}});
  await expectError(()=>checkReady(d),503);
});

test('old paid sessions receive their purchased edition from its private key', async () => {
  const cases = [[config,'1.2.1'],[settings({...env,AI_WORKFORCE_BUILDER_PRICE_ID:'price_workforce'},workforceBuilder),'0.4.1'],[settings({...env,AI_WORKFORCE_BUILDER_PRICE_ID:'price_workforce'},workforceBuilder),'0.5.0']];
  for (const [cfg,version] of cases) {
    const d = dependencies();
    d.config = {...cfg,salesOpen:false,legacyPriceId:'price_previous'};
    const p = cfg.product;
    const session = paid();
    session.metadata = {...session.metadata,product:'mindful-pages-'+p.slug,release:version,terms_version:p.termsVersion};
    session.line_items.data[0].price.id = 'price_previous';
    const key = p.slug+'-'+version+'.zip';
    d.stripe.checkout.sessions.retrieve = async () => session;
    d.store.getMetadata = async actual => {assert.equal(actual,key);return {metadata:{version,sha256:digest}}};
    d.store.get = async actual => {assert.equal(actual,key);return zipBytes};
    d.orders.setJSON = async (_,order) => {assert.equal(order.release,version);assert.equal(order.downloadKey,key)};
    const res = await retrieveDownload(request({sessionId:session.id}),d);
    assert.match(res.headers.get('content-disposition'),new RegExp(version+'\\.zip'));
    assert.deepEqual(Buffer.from(await res.arrayBuffer()),zipBytes);
  }
});

test('missing or corrupted archive stops payment before a Stripe session exists', async () => {
  for (const bytes of [null, Buffer.from('broken')]) {
    const d = dependencies();
    d.store.get = async () => bytes;
    let created = false;
    d.stripe.checkout.sessions.create = async () => {created = true;};
    await expectError(() => createCheckout(request({acceptedTerms:true, termsVersion:TERMS}),d),503);
    assert.equal(created,false);
  }
});
