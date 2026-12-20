import {useRef, useState} from 'react';

const base = '/images/product-studio/';
const shots = [
  ['splashshot', 'Freeze a crown of turquoise water behind the mug. Light the droplets from behind against dark teal.'],
  ['productlevitation', 'Float the mug at a slight angle over a periwinkle backdrop. Leave a soft oval shadow below it.'],
  ['luxuryshot', 'Set the mug on green marble edged in brass. Use a warm spotlight and emerald velvet behind it.'],
  ['lifestyleshot', 'Place the mug beside a croissant on a sunny breakfast table with the ocean softly out of focus.'],
  ['rimlighting', 'Trace the rim and handle with cool blue light in a dark studio. Keep the emblem visible with soft front lighting.'],
  ['highkey', 'Use a bright white seamless backdrop and soft, even lighting. Keep a faint shadow under the base.'],
  ['lowkey', 'Use one narrow beam of warm side light against deep charcoal shadows. Let the light fall across the emblem.'],
  ['negativespace', 'Place the mug on the far right of a golden yellow backdrop. Leave room on the left for a headline.'],
  ['seasonalcampaign', 'Frame the mug with snowy evergreen branches, red berries and softly blurred holiday lights.'],
  ['unboxing', 'Photograph the mug from above, nestled in ivory tissue in an open kraft box with the emblem facing up.'],
  ['macroshot', 'Fill the frame with a close-up of the entire round emblem. Keep the edges crisp and the glaze visible.'],
  ['editorialshot', 'Arrange the mug on terracotta steps with sunlit arches and bold diagonal shadows.']
];
const photo = code => base + code + '.webp';

export default function MugGallery() {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState('');
  const [code, direction] = shots[index];
  const prompt = '/' + code + ' — Use my uploaded product photo. Preserve the mug’s shape, color, handle and exact emblem lettering. ' + direction;
  function select(i) {
    setStatus('');
    setIndex((i + shots.length) % shots.length);
    if (!dialog.current.open) dialog.current.showModal();
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus('Copied');
    } catch {
      setStatus('Select the prompt above to copy it.');
    }
  }
  return (
    <section id="mug-gallery" aria-labelledby="gallery-title" className="mt-16 scroll-mt-32 border-t border-ink/15 pt-12">
      <div className="grid items-center overflow-hidden rounded-3xl bg-ink text-cream md:grid-cols-[1.4fr_1fr]">
        <div className="p-6 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-bright">Product Studio · The shot gallery</p>
          <h2 id="gallery-title" className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">One mug.<br/><span className="text-gold-bright">Twelve looks.</span></h2>
          <p className="mt-4 max-w-md leading-relaxed">Start with the phone photo above. See how a change in light, setting or camera angle gives the same mug a different story.</p>
          <p className="mt-5 text-sm font-semibold text-gold-bright">Play the 12-second reel · Six shots, no sound</p>
        </div>
        <video controls playsInline preload="none" width="612" height="612" className="aspect-square w-full" aria-label="Navy mug in a splash, floating, on terracotta, rim-lit, among evergreens and on marble" poster={photo('splashshot')} src={base + 'showcase.mp4'} />
      </div>
      <p className="mb-5 mt-8 text-lg font-semibold text-ink">Choose a shot to see it up close and copy the prompt.</p>
      <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
        {shots.map(([name, description], i) => (
          <button key={name} type="button" aria-haspopup="dialog" onClick={() => select(i)} className="group min-w-0 text-left" aria-label={'View /' + name + ' and its prompt'}>
            <span className="block overflow-hidden rounded-2xl">
              <img loading="lazy" decoding="async" width="615" height="615" className="aspect-square w-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" src={photo(name)} alt={'Navy mug photo direction. ' + description}/>
            </span>
            <code className="mt-2 block break-all text-xs font-semibold text-ink group-hover:underline sm:text-base">/{name}</code>
          </button>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-charcoal-muted">These AI-styled examples use the original mug photo. The reel combines six stills. Results depend on your AI tools. Check lettering, colors and proportions against your real product before publishing.</p>
      <a className="btn-primary mt-6" href="#get-the-system">Get Product Studio · $19</a>
      <dialog ref={dialog} aria-labelledby="shot-name" className="m-auto w-11/12 max-w-lg overflow-y-auto rounded-2xl bg-cream p-4 text-ink backdrop:bg-black/75" style={{maxHeight:'90dvh'}} onKeyDown={e => {
        if (e.key === 'ArrowLeft') select(index - 1);
        if (e.key === 'ArrowRight') select(index + 1);
      }}>
        <div className="mb-3 flex items-center justify-between">
          <h3 id="shot-name" className="font-mono font-bold">/{code}</h3>
          <button type="button" className="p-2 underline" onClick={() => dialog.current.close()}>Close</button>
        </div>
        <img className="mx-auto w-full rounded-xl object-contain" style={{maxHeight:'48dvh'}} width="615" height="615" src={photo(code)} alt={'White Navy mug · /' + code} loading="lazy"/>
        <div className="flex items-center justify-between py-2 text-sm font-semibold">
          <button type="button" className="py-2" onClick={() => select(index - 1)}>← Previous</button>
          <span aria-live="polite">{index + 1} of {shots.length}</span>
          <button type="button" className="py-2" onClick={() => select(index + 1)}>Next →</button>
        </div>
        <p className="select-all text-sm leading-relaxed">{prompt}</p>
        <button type="button" className="btn-primary mt-4" onClick={copy}>Copy prompt</button>
        <span role="status" className="ml-3 text-sm">{status}</span>
      </dialog>
    </section>
  );
}
