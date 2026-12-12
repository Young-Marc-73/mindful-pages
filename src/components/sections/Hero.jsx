import { ArrowDown } from "lucide-react";

const tools = [
  ["Chat History Miner", "Free skill · Plugin in testing", "Find a decision you made or a project you meant to finish. Start with a fictional chat or use your own export.", "/chathistoryminer"],
  ["AI Workforce Builder", "Coming on December 15th", "Give your AI assistants jobs. Set up a chief of staff, assign responsibilities and keep their briefings in one place.", "/ai-workforce-builder"],
  ["The Entrepreneur Challenge", "Coming on December 15th · Included in Strategic Thinking", "Bring the offer you want to launch. Work through who would buy it, what it costs to deliver and how you’ll test it.", "/strategic-thinking#get-the-system"],
];

export default function Hero() {
  return (
    <section id="top" className="bg-cream-radial pt-32 pb-12 sm:pt-40 sm:pb-20">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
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
        <dl id="skills-and-plugins" aria-label="Explore AI skills and plugins" className="scroll-mt-32 divide-y divide-cream/20 rounded-3xl bg-ink px-6 text-cream sm:px-9">
          {tools.map(([name, type, description, href]) => (
            <div key={name} className="py-6">
              <dt><span className="block text-xs font-semibold uppercase tracking-widest text-gold-bright">{type}</span><a href={href} className="mt-1 inline-block font-serif text-2xl underline decoration-gold-bright/60 underline-offset-4">{name}</a></dt>
              <dd className="mt-2 leading-relaxed text-cream/90">{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
