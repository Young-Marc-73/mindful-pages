import {useEffect,useState} from 'react';
import OrderDownload from '../components/OrderDownload';
import {PurchaseBox} from './StrategicThinking';
import {productStudio,videoProducer} from '../commerce/strategicThinking';

const kits = [
  {...productStudio,
    headline:'Get your next product ready to list.',
    intro:'Start with a phone photo and the facts you know. See which detail a buyer still needs, plan your next shot and draft a listing you can review.',
    summary:'An installable AI skill, a collection spreadsheet template and a quick-start guide.',
    features:['Photo directions for light, scale and detail','Silent 12-second video plan','Etsy title, description, tags and social caption','Batch review with a sample to approve','Printable product records and a CSV register'],
    prompt:'I sell one handmade blue mug. My photo shows two. What should I change before listing it?',
    sample:[['Lead photo','Show one mug on a plain table. Leave enough room for the handle in the thumbnail.'],['Video','Show the mug for four seconds, turn it for four, then hold it for scale.'],['Copy','Handmade Blue Mug, Sold Individually. Measure capacity before adding it to the description.']],
    note:'Bring several products in folders named by SKU. Review one draft before continuing. ZIP inventory and file exports need a compatible Python-enabled assistant. Image editing depends on your AI tools and limits. Store access is optional and depends on your connections. You approve any shop changes.'
  },
  {...videoProducer,
    headline:'Film once. Plan three edits.',
    intro:'Turn one idea into short speaking cues, separate screen recordings and an edit plan for YouTube, LinkedIn and TikTok or Reels.',
    summary:'An installable AI skill, a quick-start guide and Hook Studio, a browser tool with 500 searchable entries.',
    features:['Camera card with natural speaking cues','260 openings, 120 delivery cues and 120 closings','Timed edit maps and thumbnail concepts','Choose, replace or write your own hooks','Local journal for 24-hour and seven-day results'],
    prompt:'Show sellers how to photograph a mug so shoppers can judge its size.',
    sample:[['Opening','How tall is this mug?'],['On camera','Line up the ruler with the tabletop. Frame the rim straight on. Hold the result.'],['Private cue','Slow down while the viewer reads the measurement. Record the short opening separately.']],
    note:'You record and edit the footage. Open Hook Studio in a browser with JavaScript enabled. Enter results yourself and export backups to keep your journal. The download includes planning tools and prompts. It does not include video rendering or automatic analytics.'
  }
];
export function Studio({path}){
 const product=kits.find(p=>[p.path,p.path+'/download',p.path+'/license'].includes(path));
 if(!product)return null;
 if(path.endsWith('/download'))return <StudioDownload product={product}/>;
 if(path.endsWith('/license'))return <StudioLicense product={product}/>;
 return <section className="container-page pb-20">
  <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
   <div><span className="kicker">Mindful Pages · {product.name}</span>
    <h1 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl">{product.headline}</h1>
    <p className="mt-5 text-lg leading-relaxed text-charcoal">{product.intro}</p>
    <a href="#get-the-system" className="btn-primary mt-6 lg:hidden">Get {product.name} · $19</a>
    <div className="mt-8 rounded-3xl bg-ink p-7 text-cream">
     <p className="text-xs font-semibold uppercase tracking-widest text-gold-bright">Example request</p>
     <p className="my-5 font-serif text-2xl">“{product.prompt}”</p>
     <dl>{product.sample.map(([k,v])=><div key={k} className="border-t border-cream/20 py-3"><dt className="font-semibold text-gold-bright">{k}</dt><dd className="mt-1 leading-relaxed">{v}</dd></div>)}</dl>
    </div>
    <h2 className="mt-8 font-serif text-2xl">Before you buy</h2>
    <p className="mt-3 leading-relaxed">You’ll need an AI account that supports custom skill uploads. Extract the outer ZIP and open 00-START-HERE.md. Your AI subscription and any external services are separate.</p>
    <p className="mt-3 leading-relaxed">{product.note}</p>
   </div><PurchaseBox item={product}/>
  </div>
 </section>
}
export function StudioDownload({product}){const [session,setSession]=useState(''),[ready,setReady]=useState(false),[message,setMessage]=useState('Checking your order…');useEffect(()=>{let id='';try{id=sessionStorage.getItem('mp-'+product.slug+'-checkout')||'';}catch{}if(!id){setMessage('Your order reference is missing. Return from checkout or contact Marc with your receipt.');return;}setSession(id);fetch('/.netlify/functions/'+product.slug+'-download',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sessionId:id,action:'verify'})}).then(async r=>{const data=await r.json();if(!r.ok)throw new Error(data.message);setReady(true);setMessage('Order confirmed. Your download is ready.');}).catch(e=>setMessage(e.message));},[]);return <section className="container-page pb-20 max-w-3xl"><span className="kicker">Your download</span><h1 className="mt-6 text-5xl">Your {product.name} download</h1><p role="status" className="mt-6 text-lg">{message}</p>{ready&&<OrderDownload endpoint={'/.netlify/functions/'+product.slug+'-download'} session={session} label={'Download '+product.name} />}<p className="mt-6 text-charcoal-muted">Keep your order reference private. Extract the customer package ZIP and open 00-START-HERE.md before starting. If you need help, <a className="underline" href="/about-the-author#contact">contact Marc</a> with your receipt. Please do not purchase again.</p><a className="btn-ghost mt-6" href={product.path}>Return to product</a></section>}

export function StudioLicense({product}){return <section className="container-page pb-20 max-w-4xl"><span className="kicker">Digital product license</span><h1 className="mt-6 text-5xl">{product.name} license</h1><p className="mt-5 text-sm text-charcoal-muted">Version {product.version} · Terms {product.termsVersion} · Marc Young, Mindful Pages</p><div className="mt-8 space-y-5 leading-relaxed"><p>One digital package for personal or internal business use, whether purchased for $19 USD or received through an authorized promotion. AI access, hosting, future editions and lifetime updates are not included.</p><p>You may privately use and adapt your copy and supply it to your chosen AI provider. Do not redistribute, resell, sublicense or publish the package or substantial portions of its source. You retain ownership of your own business information.</p><p>The package is provided as is. Model performance, platform support and business outcomes are not guaranteed. You remain responsible for permissions, decisions and actions. Nothing here excludes rights that applicable law does not permit us to exclude.</p><p>Stripe handles checkout. Mindful Pages records order references, product and license acceptance for fulfillment and support. Review your AI provider's privacy settings before supplying sensitive information.</p></div><a className="btn-primary mt-9" href={product.path}>Return to product</a></section>}
