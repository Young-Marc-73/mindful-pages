import { requestEnv, dependencies, checkReady, json } from '../lib/strategic-thinking.mjs';
import { productStudio } from '../../src/commerce/strategicThinking.js';
export default async function(request, context){
  if(request.method!=='GET')return json({message:'Method not allowed.'},405);
  try{const deps=dependencies(requestEnv(request, context),productStudio);await checkReady(deps);return json({version:productStudio.version,ready:true,testMode:deps.config.mode==='test'});}catch{return json({version:productStudio.version,ready:false});}
}
