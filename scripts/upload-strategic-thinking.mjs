// Reads credentials from private stdin JSON; never pass tokens as command arguments.
import { releaseDigest } from '../netlify/lib/releases.mjs';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { getStore } from '@netlify/blobs';
import { strategicThinking, workforceBuilder } from '../src/commerce/strategicThinking.js';
let input='';for await(const chunk of process.stdin)input+=chunk;
const {siteID,token,file,product='strategic-thinking'}=JSON.parse(input);
const selected=[strategicThinking,workforceBuilder].find(p=>p.slug===product);
if(!selected)throw new Error('Unknown product.');
const RELEASE=selected.version,ZIP_KEY=`${selected.slug}-${RELEASE}.zip`;
if(!siteID||!token||!file)throw new Error('Private stdin JSON requires siteID, token and absolute ZIP file path.');
const data=await readFile(file);
if(data.length>4*1024*1024 || data.subarray(0,4).toString('hex')!=='504b0304')throw new Error('Expected a ZIP under 4 MiB.');
const store=getStore({name:'paid-downloads',siteID,token,consistency:'strong'});
const sha256=createHash('sha256').update(data).digest('hex');
if (sha256 !== releaseDigest(selected, RELEASE)) throw new Error('File does not match this customer release.');
await store.set(ZIP_KEY,data,{onlyIfNew:true,metadata:{version:RELEASE,sha256}});
const entry=await store.getMetadata(ZIP_KEY);
const stored = await store.get(ZIP_KEY,{type:'arrayBuffer'});
if(entry?.metadata?.version!==RELEASE || entry?.metadata?.sha256!==sha256 || !stored ||
    createHash('sha256').update(new Uint8Array(stored)).digest('hex')!==sha256)throw new Error('Upload verification failed.');
console.log(`Private release ${RELEASE} uploaded and verified (${data.length} bytes).`);
