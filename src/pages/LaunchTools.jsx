import { ArrowRight } from 'lucide-react';

export function MinerPage() {
  return <section className="container-page max-w-4xl pb-20">
    <p className="kicker">Free AI skill</p>
    <h1 className="mt-5 font-serif text-5xl sm:text-6xl">Chat History Miner</h1>
    <p className="mt-5 max-w-2xl text-lg leading-relaxed">Remember deciding on a price, but can’t remember which chat it was in? The Miner finds the decision, shows you the words you used and helps you save it for your next project.</p>
    <div className="mt-7 flex flex-wrap gap-3"><a className="btn-primary" download href="/downloads/Mindful-Pages-Chat-History-Miner.zip">Download the free skill</a><a className="btn-ghost" href="/chathistoryminer/demo/">Try a fictional example <ArrowRight aria-hidden="true" className="h-4 w-4"/></a></div>
    <h2 className="mt-12 font-serif text-3xl">Start with your own conversations</h2>
    <ol className="mt-5 list-decimal space-y-4 pl-6 leading-relaxed">
      <li>For a whole-history review, request an export from each AI provider you want to include. You can also try the Miner on one saved chat.</li>
      <li>Install the skill ZIP in a compatible AI workspace. For manual setup, unpack it and give your assistant the included SKILL.md instructions. Keep any private material you want to exclude out of the files you share.</li>
      <li>Attach your export to your chosen AI and enter <code>/start miner</code>. Review each finding alongside its source, then decide what to keep as a task, reference, decision or project.</li>
    </ol>
    <p className="mt-7 text-sm text-charcoal-muted">The interactive example uses fictional conversations and requires no upload. A separate ChatGPT plugin is in testing.</p>
  </section>;
}

export function ChallengePage() {
  return <section className="container-page max-w-4xl pb-20">
    <p className="kicker">Coming on December 15th · Strategic Thinking System</p>
    <h1 className="mt-5 font-serif text-5xl sm:text-6xl">The Entrepreneur Challenge</h1>
    <p className="mt-5 max-w-2xl text-lg leading-relaxed">Bring one offer you’re thinking of selling. Work through who else serves that buyer, what you can realistically promise, where the income will go, what could go wrong and how you would recover.</p>
    <div className="my-9 rounded-3xl bg-cream-soft p-7 sm:p-9"><h2 className="font-serif text-3xl">Try it with one offer</h2><p className="mt-4 leading-relaxed">After loading the skill, start with a message like this.</p><p className="my-4 rounded-2xl bg-ink p-5 text-cream"><code>/start challenge: I want to photograph five products for local Etsy sellers for $150.</code></p><p className="leading-relaxed">Look at what a seller could buy instead. Estimate your time and expenses, then choose one small test. Bring back the result before deciding whether to launch, revise or hold.</p></div>
    <p className="mb-5 leading-relaxed">The Challenge is one of two workflows in the $49 Strategic Thinking System. The same download also helps you work through business decisions.</p>
    <a className="btn-primary" href="/strategic-thinking">Explore the Strategic Thinking System <ArrowRight aria-hidden="true" className="h-4 w-4"/></a>
  </section>;
}
