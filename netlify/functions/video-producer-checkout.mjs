import { requestEnv, dependencies, createCheckout, json, safeError } from '../lib/strategic-thinking.mjs';
import { videoProducer } from '../../src/commerce/strategicThinking.js';
export default async function(request, context){
  if(request.method!=='POST')return json({message:'Method not allowed.'},405);
  try{return json(await createCheckout(request,dependencies(requestEnv(request, context),videoProducer)));}catch(error){return safeError(error);}
}
