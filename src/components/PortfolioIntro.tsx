import { ArrowRight } from 'lucide-react'
import { categories, type CategoryId } from '../data/portfolio'
import Img from './Img'
import Reveal from './Reveal'

export default function PortfolioIntro({ onSelect }: { onSelect: (id: CategoryId | 'all') => void }) {
  return (
    <section id="portfolio" aria-labelledby="portfolio-intro-title" className="bg-ivory py-14 lg:py-16">
      <div className="mx-auto grid grid-cols-1 max-w-[1440px] gap-8 px-5 sm:px-8 lg:grid-cols-[260px_1fr] lg:gap-10 lg:px-12 xl:grid-cols-[300px_1fr]">
        <Reveal className="flex flex-col justify-center">
          <p className="eyebrow text-gold-deep">Our Portfolio</p>
          <h2 id="portfolio-intro-title" className="display mt-3 text-[40px] lg:text-[46px]">
            Moments <br className="hidden lg:block" />
            That Matter
          </h2>
          <p className="mt-4 max-w-[340px] text-[14px] leading-relaxed text-muted">
            From intimate ceremonies to grand celebrations, we capture the real moments that tell your unique story.
          </p>
          <button type="button" onClick={() => onSelect('all')} className="link-arrow mt-6 self-start text-ink">
            Explore Portfolio <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </Reveal>

        <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0">
          {categories.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 70} className="w-[64%] shrink-0 snap-start sm:w-[38%] lg:w-auto">
              <button
                type="button"
                onClick={() => onSelect(c.id)}
                className="group relative block aspect-[3/4] w-full overflow-hidden rounded-2xl bg-night text-left shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
                aria-label={`${c.title} — ${c.subtitle}. Show ${c.title.toLowerCase()} photos`}
              >
                <Img photo={c.cover} sizes="(min-width: 1024px) 18vw, 60vw" className="zoom-img h-full w-full object-cover" />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/90 via-night/25 to-transparent transition-opacity duration-500 group-hover:from-night/95" />
                <span className="pointer-events-none absolute inset-2.5 rounded-xl border border-white/15 transition-colors duration-500 group-hover:border-gold/60" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                  <span>
                    <span className="block font-serif text-[22px] leading-none text-white">{c.title}</span>
                    <span className="mt-1 block text-[11px] tracking-[0.04em] text-white/75">{c.subtitle}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 -translate-x-1 text-gold opacity-75 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" strokeWidth={1.6} />
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
