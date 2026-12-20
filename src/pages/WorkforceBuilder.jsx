import OrderDownload from '../components/OrderDownload';
import {useEffect,useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {PurchaseBox} from './StrategicThinking';
import {workforceBuilder as product} from '../commerce/strategicThinking';

export function WorkforceFeature(){return <section className="container-page pb-16"><div className="grid gap-7 rounded-[2rem] border border-ink/10 bg-sage/10 p-8 sm:p-10 lg:grid-cols-[1.6fr_1fr]"><div><p className="kicker">New · early access</p><h2 className="mt-4 text-4xl">Build your own AI workforce.</h2><p className="mt-4 text-charcoal-muted leading-relaxed">Turn the AI tools you already use into an organized business support system, with clear roles, repeatable work and human oversight.</p></div><div className="flex flex-col items-start justify-center lg:items-end"><p className="mb-4 text-sm">$49 USD · one-time purchase</p><a className="btn-primary" href={product.path}>Explore AI Workforce Builder <ArrowRight className="h-4 w-4"/></a></div></div></section>}

export default function WorkforceBuilder(){
  return <>
    <section className="container-page pb-14">
      <p className="kicker">{product.name}</p>
      <h1 className="mt-5 max-w-5xl text-4xl leading-[1.08] sm:text-6xl">Build a 24/7 AI team around your business. <em className="text-gold-deep">Stay in charge.</em></h1>
      <div className="mt-8 grid gap-7 text-lg leading-relaxed lg:grid-cols-2 lg:gap-12">
        <div className="rounded-3xl border border-ink/10 bg-cream-soft p-6 sm:p-8">
          <p><strong>ChatGPT Dots</strong> and <strong>Grok Bots</strong> can now work around the clock on their own cloud computers while:</p>
          <ul className="my-4 list-disc space-y-1 pl-6 marker:text-gold-deep">
            <li>watching your inbox,</li>
            <li>browsing the web,</li>
            <li>handing off tasks between specialist agents,</li>
            <li>and preparing reports</li>
          </ul>
          <p>They can do all this and more while your laptop is closed.</p>
        </div>
        <div className="self-center">
          <p>Knowing what is actually possible for your operation—and how to set it up safely—is the hard part.</p>
          <p className="mt-5">The <strong>AI Workforce Builder</strong> starts by learning how your business runs. It asks one practical question at a time, shows you where always-on agents can take real work off your plate, and walks you step-by-step through setting up and testing a team you trust.</p>
          <a href="#get-the-system" className="btn-primary mt-7">Get the Builder — ${product.price} <ArrowRight className="h-4 w-4" aria-hidden="true"/></a>
        </div>
      </div>
    </section>
    <div className="container-page divide-y divide-ink/10">
      <section className="grid gap-7 border-t border-ink/10 py-12 lg:grid-cols-[1fr_1.65fr] lg:gap-14">
        <div>
          <h2 className="text-4xl">How the Builder works with you</h2>
          <p className="mt-4 leading-relaxed">You don't need to know prompt engineering or multi-agent architecture. The Builder guides the entire process in plain language:</p>
        </div>
        <ul className="list-disc space-y-5 pl-5 leading-relaxed marker:text-gold-deep">
          <li><strong>Learns Your Business First:</strong> Instead of forcing you into a rigid template, it walks through your goals, daily bottlenecks, existing tools, and comfort level one question at a time.</li>
          <li><strong>Shows You What's Possible:</strong> Once it understands how you operate, it spots high-leverage tasks you might not realize <strong>Bots and Dots</strong> can handle—from overnight research to proactive inbox triage.</li>
          <li><strong>Architects Your Custom Team:</strong> It maps out clear roles for a <strong>Chief of Staff</strong> and specialist sub-agents, defining who handles what and how they pass work to each other.</li>
          <li><strong>Sets Practical Guardrails:</strong> It helps you draw strict permission lines so high-stakes moves—like sending client emails, editing live records, or spending money—always pause for your sign-off.</li>
          <li><strong>Guides You Through Setup &amp; Testing:</strong> It gives you clear instructions to connect your apps, run safe dry tests, and refine routines until they run reliably on their own.</li>
        </ul>
      </section>
      <section className="py-12">
        <h2 className="text-4xl">What your Bots &amp; Dots can take off your plate</h2>
        <p className="mt-4 leading-relaxed">With the right structure and guardrails, persistent cloud agents operate like real digital staff:</p>
        <ul className="mt-7 grid gap-5 leading-relaxed sm:grid-cols-2">
          <li className="rounded-3xl bg-sage/10 p-6"><strong className="mb-2 block">24/7 Cloud Execution:</strong> Your agents run on dedicated cloud computers and browsers, handling scheduled checks and background tasks even when you are offline.</li>
          <li className="rounded-3xl bg-sage/10 p-6"><strong className="mb-2 block">Multi-Agent Delegation:</strong> A lead coordinator routes tasks to specialized agents (operations, research, follow-ups, QA) and brings finished work back to you for review.</li>
          <li className="rounded-3xl bg-sage/10 p-6"><strong className="mb-2 block">Live App &amp; Browser Action:</strong> Connect directly to Gmail, Calendar, Drive, Slack, Teams, and CRMs—or let your agents navigate web portals on their own cloud browser.</li>
          <li className="rounded-3xl bg-sage/10 p-6"><strong className="mb-2 block">Proactive Monitoring:</strong> Agents watch for new customer quotes, overdue tasks, or incoming reports and alert you only when something genuinely needs your attention.</li>
        </ul>
      </section>
      <section className="grid gap-7 py-12 lg:grid-cols-[1fr_1.65fr] lg:gap-14">
        <div><h2 className="text-4xl">Seven guided stages</h2><p className="mt-4">From initial conversation to a running operation:</p></div>
        <ol className="list-decimal space-y-4 pl-6 leading-relaxed marker:font-semibold marker:text-gold-deep">
          <li><strong>Discovery</strong> — Map out your business goals, daily routines, and biggest time drains.</li>
          <li><strong>Assessment</strong> — Review your current apps, workflows, and where automation fits best.</li>
          <li><strong>Organization</strong> — Design clear roles and reporting lines across your Bots and Dots.</li>
          <li><strong>Configuration</strong> — Set exact permissions, escalation triggers, and human approval gates.</li>
          <li><strong>Integration</strong> — Follow step-by-step instructions to connect your workspace tools and cloud browsers.</li>
          <li><strong>Implementation</strong> — Run safe practice tests and recovery checkpoints before going live.</li>
          <li><strong>Evaluation</strong> — Review real-world results and tune your routines as your business evolves.</li>
        </ol>
      </section>
    </div>
    <section className="border-t border-ink/10 bg-cream-soft py-12">
      <div className="container-page max-w-4xl">
        <PurchaseBox item={product} workforce>
          <h2 className="text-4xl">What's included</h2>
          <p className="mt-5 text-xl font-semibold">{product.name} · Version {product.version} (Early Access)</p>
          <p className="mt-2"><strong>${product.price} USD</strong> · One-time purchase <em>(applicable tax calculated at checkout)</em></p>
          <ul className="mt-6 list-disc space-y-4 pl-5 leading-relaxed marker:text-gold-deep">
            <li><strong>Installable AI Skill</strong> — Guided setup compatible with <strong>ChatGPT Dots</strong>, <strong>Grok Bots</strong>, and skill-enabled chats.</li>
            <li><strong>Custom Workforce Blueprints</strong> — Tailored role definitions and handoff rules for your Chief of Staff and specialist agents.</li>
            <li><strong>Reusable Operational Playbooks</strong> — Adaptable routines for quote tracking, reporting, and recurring business ops.</li>
            <li><strong>Permission &amp; Safety Frameworks</strong> — Clear guardrails separating autonomous background work from human-approved actions.</li>
            <li><strong>Safe Test Mode &amp; Quick-Start Guide (<code>00-START-HERE.md</code>)</strong> — Practice scenarios and plain-English setup instructions.</li>
          </ul>
          <h2 className="mt-8 border-t border-ink/10 pt-8 text-3xl">Quick-start: Your first session</h2>
          <ol className="mt-5 list-decimal space-y-4 pl-6 leading-relaxed">
            <li><strong>Unzip once:</strong> Open <code>00-START-HERE.md</code> and keep the inner skill ZIP compressed.</li>
            <li><strong>Install the skill:</strong> Upload the inner ZIP to your <strong>ChatGPT Dot</strong>, <strong>Grok Bot</strong> skill library, or compatible chat, then enter <code>/help workforce</code> to verify v{product.version}.</li>
            <li><strong>Test or launch:</strong> Run <code>/test workforce new</code> to try a sample scenario, or <code>/start workforce</code> to start mapping your own business.</li>
            <li><strong>Stay in charge:</strong> Review and approve every permission boundary first, then enter <code>/HQ</code> anytime to check priorities and reports.</li>
          </ol>
          <h2 className="mt-8 border-t border-ink/10 pt-8 text-3xl">Compatibility &amp; license notes</h2>
          <ul className="mt-5 list-disc space-y-4 border-b border-ink/10 pb-7 pl-5 leading-relaxed marker:text-gold-deep">
            <li><strong>Platform Requirements:</strong> Works with AI accounts that support custom skill uploads and persistent agents (such as <strong>ChatGPT Dots</strong> or <strong>Grok Bots</strong>). Your AI subscription, cloud credit usage, third-party app connections, and scheduling limits depend on your provider and are separate.</li>
            <li><strong>Early Access:</strong> Practice runs use sample scenarios. Always verify your app connections and first scheduled routine before relying on them for live operations.</li>
            <li><strong>License:</strong> One-time purchase for Version {product.version} (personal or internal business use). Future editions or lifetime updates are not included.</li>
          </ul>
        </PurchaseBox>
      </div>
    </section>
  </>;
}

export function WorkforceDownload(){const [session,setSession]=useState(''),[ready,setReady]=useState(false),[message,setMessage]=useState('Checking your order…');useEffect(()=>{let id='';try{id=sessionStorage.getItem('mp-ai-workforce-builder-checkout')||'';}catch{}if(!id){setMessage('Your order reference is missing. Return from checkout or contact Marc with your receipt.');return;}setSession(id);fetch('/.netlify/functions/ai-workforce-builder-download',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sessionId:id,action:'verify'})}).then(async r=>{const data=await r.json();if(!r.ok)throw new Error(data.message);setReady(true);setMessage('Order confirmed. Your download is ready.');}).catch(e=>setMessage(e.message));},[]);return <section className="container-page pb-20 max-w-3xl"><span className="kicker">Your download</span><h1 className="mt-6 text-5xl">Your AI workforce starts here.</h1><p role="status" className="mt-6 text-lg">{message}</p>{ready&&<OrderDownload endpoint="/.netlify/functions/ai-workforce-builder-download" session={session} label="Download AI Workforce Builder" />}<p className="mt-6 text-charcoal-muted">Keep your order reference private. Extract the customer package ZIP and open 00-START-HERE.md before starting. If you need help, <a className="underline" href="/about-the-author#contact">contact Marc</a> with your receipt; do not purchase again.</p><a className="btn-ghost mt-6" href={product.path}>Return to product</a></section>}

export function WorkforceLicense(){return <section className="container-page pb-20 max-w-4xl"><span className="kicker">Digital product license</span><h1 className="mt-6 text-5xl">AI Workforce Builder license</h1><p className="mt-5 text-sm text-charcoal-muted">Version {product.version} · Terms {product.termsVersion} · Marc Young, Mindful Pages</p><div className="mt-8 space-y-5 leading-relaxed"><p>One digital package for personal or internal business use, whether purchased for $49 USD or received through an authorized promotion. AI access, hosting, future editions and lifetime updates are not included.</p><p>You may privately use and adapt your copy and supply it to your chosen AI provider. Do not redistribute, resell, sublicense or publish the package or substantial portions of its source. You retain ownership of your own business information.</p><p>The package is provided as is. Model performance, platform support and business outcomes are not guaranteed. You remain responsible for permissions, decisions and actions. Nothing here excludes rights that applicable law does not permit us to exclude.</p><p>Stripe handles checkout. Mindful Pages records order references, product and license acceptance for fulfillment and support. Review your AI provider's privacy settings before supplying sensitive information.</p></div><a className="btn-primary mt-9" href={product.path}>Return to product</a></section>}
