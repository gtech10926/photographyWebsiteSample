import { useState } from 'react';
import { Play } from 'lucide-react';
import type { Film } from '@/types';
import { films } from '@/data/content';
import { site } from '@/config/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Img } from '@/components/ui/Img';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { DemoNote } from '@/components/ui/DemoNote';
import { YoutubeIcon } from '@/components/ui/SocialIcons';

/** Click-to-load YouTube player: shows a poster first, so no YouTube scripts load until requested. */
function FilmPlayer({ film, large }: { film: Film; large?: boolean }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="group">
      <div className="relative aspect-video overflow-hidden bg-ink-soft">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={`${film.title} — ${film.category}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button onClick={() => setPlaying(true)} className="absolute inset-0 block h-full w-full" aria-label={`Play film: ${film.title}`}>
            <Img src={film.poster} width={large ? 1600 : 800} sizes={large ? '(min-width:1024px) 66vw, 100vw' : '(min-width:1024px) 25vw, 50vw'} alt="" className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
            <span className="absolute inset-0 bg-ink/40 transition-colors duration-500 group-hover:bg-ink/25" />
            <span className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/60 text-ivory backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold group-hover:text-ink ${large ? 'h-24 w-24' : 'h-14 w-14'}`}>
              <Play className={`${large ? 'h-8 w-8' : 'h-5 w-5'} translate-x-0.5 fill-current`} />
            </span>
            {large && (
              <span className="absolute bottom-6 left-6 right-6 hidden text-left sm:bottom-10 sm:left-10 sm:block">
                <span className="eyebrow text-gold-light">{film.category}</span>
                <span className="mt-2 block font-serif text-3xl font-light text-ivory sm:text-5xl">{film.title}</span>
              </span>
            )}
          </button>
        )}
      </div>
      {!large && (
        <div className="mt-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-light">{film.category}</p>
          <h3 className="mt-1.5 font-serif text-xl font-light text-ivory sm:text-2xl">{film.title}</h3>
          <p className="mt-1 text-[11px] text-ivory/40">{film.credit}</p>
        </div>
      )}
      {large && (
        <div className="mt-4">
          <div className="sm:hidden">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-light">{film.category}</p>
            <h3 className="mt-1.5 font-serif text-2xl font-light text-ivory">{film.title}</h3>
          </div>
          <p className="mt-1 text-[11px] text-ivory/40">{film.credit}</p>
        </div>
      )}
    </div>
  );
}

export function Films() {
  const [featured, ...rest] = films;
  return (
    <section id="films" className="section-y bg-ink text-ivory" aria-labelledby="films-title">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="films-title" dark eyebrow="Photography Films" title={<>Stories in <em className="text-gold-light">Motion</em></>} intro="Cinematic wedding highlights, pre-wedding films and behind-the-scenes moments — the sound, movement and laughter that photographs can only hint at." />
          <Reveal>
            <div className="flex flex-wrap gap-3">
              <LinkButton href={site.social.youtubeLive} variant="outline-light" className="hover:!border-red-600 hover:!bg-red-600 hover:!text-white" aria-label="Watch live on YouTube (opens in a new tab)">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                </span>
                Watch Live
              </LinkButton>
              <LinkButton href={site.social.youtube} variant="outline-light">
                <YoutubeIcon className="h-4 w-4" /> Watch More on YouTube
              </LinkButton>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <FilmPlayer film={featured} large />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((f, i) => (
            <Reveal key={f.id} delay={i * 90}>
              <FilmPlayer film={f} />
            </Reveal>
          ))}
        </div>

        <DemoNote dark className="mt-12">
          Sample third-party YouTube videos are embedded only to demonstrate the player; the YouTube button links to a placeholder channel URL. Replace both with the client’s own films and channel.
        </DemoNote>
      </div>
    </section>
  );
}
