import MugGallery from './MugGallery';
import {useEffect,useState} from 'react';
import OrderDownload from '../components/OrderDownload';
import {PurchaseBox} from './StrategicThinking';
import {productStudio,videoProducer} from '../commerce/strategicThinking';

const kits = [
  {...productStudio,
    headline:<>Turn phone photos and rough notes<br />Into ready-to-publish<br /><span className="text-gold-deep">Product listings</span></>,
    intro:'Upload a photo or even a whole batch of photos of what you make and share a few basic facts. Product Studio spots missing buyer details, plans your next shots, and drafts your shop copy—so you can review and publish with confidence.',
    summary:'An installable AI skill, a collection spreadsheet template and a quick-start guide.',
    features:[
      'Photo directions for light, scale and detail',
      'Silent 12-second video plan',
      'Titles and descriptions for any shop, including Etsy, Shopify, Amazon, Amazon Handmade, eBay, Facebook Marketplace, TikTok Shop, WooCommerce, Big Cartel, Squarespace, Wix and your own website',
      'Etsy tags and suggested attributes',
      'Social captions for Instagram, Facebook, TikTok, Pinterest, LinkedIn and other channels',
      'Batch review with a sample to approve',
      'Printable product records and a CSV register'
    ],
    note:'You can bring several products in folders named by SKU. Review one draft before continuing. ZIP inventory and file exports need a compatible Python-enabled assistant. Image editing depends on your AI tools and limits. Store access is optional and depends on your connections. You approve any shop changes.'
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
function MugExample() {
  return (
    <section aria-labelledby="mug-example" className="mt-9 overflow-hidden rounded-3xl border border-ink/10 bg-cream-soft">
      <div className="p-5 sm:p-7">
        <p className="kicker">Product Studio in action</p>
        <h2 id="mug-example" className="mt-3 font-serif text-3xl text-ink">One mug, before and after</h2>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <figure>
            <img className="w-full rounded-xl" width="780" height="1040" src="/images/product-studio/mug-front.webp" alt="White mug standing on a metal countertop with a U.S. Navy emblem and a large handle on the right" />
            <figcaption className="mt-2 text-sm text-charcoal-muted">Original phone photo</figcaption>
          </figure>
          <figure>
            <img className="w-full rounded-xl" width="780" height="1040" src="/images/product-studio/mug-reflection.webp" alt="AI-styled white Navy mug against a dark blue background, reflected in a glossy tabletop" />
            <figcaption className="mt-2 text-sm text-charcoal-muted">AI-generated result</figcaption>
          </figure>
        </div>
        <div className="mt-5 rounded-xl border border-ink/10 bg-white/60 p-4">
          <code className="font-semibold text-ink">/reflectionshot</code>
          <p className="mt-2 leading-relaxed text-charcoal">Keep the mug and emblem intact. Replace the kitchen background with deep navy blue and place the mug on a glossy surface with a soft mirror reflection.</p>
        </div>
        <h3 className="mt-5 font-semibold text-ink">Your rough notes</h3>
        <p className="mt-1 leading-relaxed">“One white mug. Navy emblem on the front. Large curved handle.”</p>
      </div>
      <div className="bg-ink p-5 text-cream sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold-bright">Sample listing draft</p>
        <h3 className="my-3 font-serif text-2xl">White Coffee Mug with U.S. Navy Emblem</h3>
        <p className="leading-relaxed">This white coffee mug has a large curved handle and a round United States Navy emblem. An eagle with outstretched wings sits above an anchor at the center of the design. Includes one mug.</p>
        <dl className="mt-5">
          <div className="border-t border-cream/20 py-3">
            <dt className="font-semibold text-gold-bright">What a buyer still needs to know</dt>
            <dd className="mt-1 leading-relaxed">How many ounces does it hold? Are there any chips, stains or signs of wear inside the mug? Check these before publishing.</dd>
          </div>
          <div className="border-t border-cream/20 pt-3">
            <dt className="font-semibold text-gold-bright">Your next shot</dt>
            <dd className="mt-1 leading-relaxed">Move the mug off the reflective counter and onto a plain towel by a window. Shoot from just above the rim so buyers can see the inside, the emblem and the full handle in one photo.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function AIOptions() {
  return (
    <section aria-labelledby="ai-options" className="mt-8">
      <h2 id="ai-options" className="font-serif text-2xl">Use Product Studio with your AI assistant</h2>
      <p className="mt-3 leading-relaxed">You can use Product Studio with ChatGPT, Claude, Gemini Apps, Microsoft 365 Copilot Chat or Perplexity Computer when your account supports custom skills. You can also use the skill folder in Codex, Claude Code, Gemini CLI, GitHub Copilot, Cursor or Grok Build.</p>
      <p className="mt-3 leading-relaxed">Extract the outer ZIP and open <code className="text-sm">00-START-HERE.md</code>. Your AI subscription and any external services are separate.</p>
      <details className="mt-4 rounded-xl border border-ink/10 p-4">
        <summary className="cursor-pointer font-semibold text-ink">Which file should I upload?</summary>
        <p className="mt-3 leading-relaxed">For a skill ZIP upload in ChatGPT or Claude, choose the smaller ZIP inside your download. In Gemini Apps, you can select the extracted folder containing <code>SKILL.md</code>.</p>
        <p className="mt-3 leading-relaxed">For Microsoft 365 Copilot Chat or Perplexity Computer, open the inner skill folder. Zip <code>SKILL.md</code> and its supporting folders together so the file is at the top of the ZIP. For other assistants, follow their instructions for importing a skill folder.</p>
      </details>
    </section>
  );
}

export function Studio({path}){
 const isStudio=path===productStudio.path;
 const product=kits.find(p=>[p.path,p.path+'/download',p.path+'/license'].includes(path));
 if(!product)return null;
 if(path.endsWith('/download'))return <StudioDownload product={product}/>;
 if(path.endsWith('/license'))return <StudioLicense product={product}/>;
 return <section className="container-page pb-20">
  <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
   <div><span className="kicker">Mindful Pages · {product.name}</span>
    {isStudio ? (
      <div className="mt-5" style={{containerType:'inline-size'}}>
        <h1 className="text-left text-2xl font-bold leading-[1.22] text-ink"
          style={{fontFamily:'"Liberation Serif", "Times New Roman", Times, serif', fontSize:'clamp(1rem, 6.15cqw, 3rem)'}}>
          {product.headline}
        </h1>
      </div>
    ) : <h1 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl">{product.headline}</h1>}
    <p className="mt-5 text-lg leading-relaxed text-charcoal">{product.intro}</p>
    <a href="#get-the-system" className="btn-primary mt-6 lg:hidden">Get {product.name} · $19</a>
    {isStudio ? <MugExample /> : <>
    <div className="mt-8 rounded-3xl bg-ink p-7 text-cream">
     <p className="text-xs font-semibold uppercase tracking-widest text-gold-bright">Example request</p>
     <p className="my-5 font-serif text-2xl">“{product.prompt}”</p>
     <dl>{product.sample.map(([k,v])=><div key={k} className="border-t border-cream/20 py-3"><dt className="font-semibold text-gold-bright">{k}</dt><dd className="mt-1 leading-relaxed">{v}</dd></div>)}</dl>
    </div>
    <h2 className="mt-8 font-serif text-2xl">Before you buy</h2>
    <p className="mt-3 leading-relaxed">You’ll need an AI account that supports custom skill uploads. Extract the outer ZIP and open 00-START-HERE.md. Your AI subscription and any external services are separate.</p>
    </>}
    {isStudio && <AIOptions />}
    <p className="mt-3 leading-relaxed">{product.note}</p>
   </div><PurchaseBox item={product}/>
  </div>
  {isStudio && <MugGallery />}
 </section>
}
export function StudioDownload({product}){const [session,setSession]=useState(''),[ready,setReady]=useState(false),[message,setMessage]=useState('Checking your order…');useEffect(()=>{let id='';try{id=sessionStorage.getItem('mp-'+product.slug+'-checkout')||'';}catch{}if(!id){setMessage('Your order reference is missing. Return from checkout or contact Marc with your receipt.');return;}setSession(id);fetch('/.netlify/functions/'+product.slug+'-download',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sessionId:id,action:'verify'})}).then(async r=>{const data=await r.json();if(!r.ok)throw new Error(data.message);setReady(true);setMessage('Order confirmed. Your download is ready.');}).catch(e=>setMessage(e.message));},[]);return <section className="container-page pb-20 max-w-3xl"><span className="kicker">Your download</span><h1 className="mt-6 text-5xl">Your {product.name} download</h1><p role="status" className="mt-6 text-lg">{message}</p>{ready&&<OrderDownload endpoint={'/.netlify/functions/'+product.slug+'-download'} session={session} label={'Download '+product.name} />}<p className="mt-6 text-charcoal-muted">Keep your order reference private. Extract the customer package ZIP and open 00-START-HERE.md before starting. If you need help, <a className="underline" href="/about-the-author#contact">contact Marc</a> with your receipt. Please do not purchase again.</p><a className="btn-ghost mt-6" href={product.path}>Return to product</a></section>}

export function StudioLicense({product}){return <section className="container-page pb-20 max-w-4xl"><span className="kicker">Digital product license</span><h1 className="mt-6 text-5xl">{product.name} license</h1><p className="mt-5 text-sm text-charcoal-muted">Version {product.version} · Terms {product.termsVersion} · Marc Young, Mindful Pages</p><div className="mt-8 space-y-5 leading-relaxed"><p>One digital package for personal or internal business use, whether purchased for $19 USD or received through an authorized promotion. AI access, hosting, future editions and lifetime updates are not included.</p><p>You may privately use and adapt your copy and supply it to your chosen AI provider. Do not redistribute, resell, sublicense or publish the package or substantial portions of its source. You retain ownership of your own business information.</p><p>The package is provided as is. Model performance, platform support and business outcomes are not guaranteed. You remain responsible for permissions, decisions and actions. Nothing here excludes rights that applicable law does not permit us to exclude.</p><p>Stripe handles checkout. Mindful Pages records order references, product and license acceptance for fulfillment and support. Review your AI provider's privacy settings before supplying sensitive information.</p></div><a className="btn-primary mt-9" href={product.path}>Return to product</a></section>}
