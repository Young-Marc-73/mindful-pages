import { ArrowDown } from "lucide-react";

const tools = [
  ["Strategic Thinking", "AI skill", "Work through a business decision. Gather the facts, test your assumptions and decide what to do next."],
  ["AI Workforce Builder", "AI skill", "Give your AI assistants jobs. Set up a chief of staff, assign responsibilities and bring their briefings into one place."],
  ["Chat History Miner", "Plugin", "Pick up a project you lost in an old chat. Review decisions, tasks and unfinished ideas from your exported conversations."],
];

export default function Hero() {
  return (
    <section id="top" className="bg-cream-radial pt-32 pb-12 sm:pt-40 sm:pb-20">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <p className="mb-5 font-semibold text-sage-deep">Coming on December 15th</p>
          <h1 className="max-w-xl text-balance font-serif text-5xl font-semibold leading-[1.05] text-ink sm:text-6xl">
            AI skills and plugins for the solo entrepreneur
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal">
            When you run the business yourself, planning, research and follow-up all land on your desk. Give your AI a way to help with that work, from finding a decision in an old chat to preparing your morning briefing.
          </p>
          <a href="#skills-and-plugins" className="btn-primary mt-7 lg:hidden">
            Explore the skills and plugins <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <dl id="skills-and-plugins" aria-label="Upcoming AI skills and plugins" className="scroll-mt-32 divide-y divide-cream/20 rounded-3xl bg-ink px-6 text-cream sm:px-9">
          {tools.map(([name, type, description]) => (
            <div key={name} className="py-6">
              <dt><span className="block text-xs font-semibold uppercase tracking-widest text-gold-bright">{type}</span><span className="mt-1 block font-serif text-2xl">{name}</span></dt>
              <dd className="mt-2 leading-relaxed text-cream/90">{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
