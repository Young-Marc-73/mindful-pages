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
