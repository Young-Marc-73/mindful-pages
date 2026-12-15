import { requestEnv, dependencies, checkReady, json } from '../lib/strategic-thinking.mjs';
import { workforceBuilder } from '../../src/commerce/strategicThinking.js';
export default async function(request, context){
  if(request.method!=='GET')return json({message:'Method not allowed.'},405);
  try{const deps=dependencies(requestEnv(request, context),workforceBuilder);await checkReady(deps);return json({version:workforceBuilder.version,ready:true,testMode:deps.config.mode==='test'});}catch{return json({version:workforceBuilder.version,ready:false});}
}
