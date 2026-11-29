import { Heart } from 'lucide-react';
import { instagramPosts } from '@/data/content';
import { site } from '@/config/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Img } from '@/components/ui/Img';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { DemoNote } from '@/components/ui/DemoNote';
import { InstagramIcon } from '@/components/ui/SocialIcons';

export function Instagram() {
  return (
    <section id="instagram" className="section-y bg-beige/60" aria-labelledby="instagram-title">
      <div className="container-x">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="instagram-title" eyebrow={site.social.instagramHandle} title={<>Moments on <em className="text-gold-dark">Instagram</em></>} intro="Little stories from recent shoots, behind-the-scenes days and favourite frames." />
          <Reveal>
            <LinkButton href={site.social.instagram} variant="primary">
              <InstagramIcon className="h-4 w-4" /> Follow on Instagram
            </LinkButton>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-1.5 sm:gap-3 lg:gap-4">
          {instagramPosts.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 80}>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="group relative block aspect-square overflow-hidden bg-beige" aria-label={`${p.alt} — view on Instagram (demo link)`}>
                <Img src={p.image} width={600} sizes="33vw" alt={p.alt} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/55 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden>
                  <InstagramIcon className="h-7 w-7" />
                  <span className="hidden items-center gap-1.5 text-sm font-semibold sm:flex">
                    <Heart className="h-4 w-4 fill-current" /> {p.likes.toLocaleString('en-IN')}
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <DemoNote className="mt-8">Sample posts — this grid does not fetch a live Instagram feed. Connect the Instagram API later to show real posts.</DemoNote>
      </div>
    </section>
  );
}
