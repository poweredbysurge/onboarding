// How to add job photos (fulfillment ONB-01, ONB-06, ONB-12/17). The welcome email, the Media folder
// README and HQ's homework reminder all link here, so the video can change without editing them.
// Link format: /photos?c=<client-slug>&company=<Business name>&f=<Media folder id>  (all optional).

import { FolderOpen, PlayCircle } from 'lucide-react';
import { RULES, STEPS, VIDEO, folderLink, videoSrc, wideSrc } from '@/lib/photos-page';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'How to add your job photos | The Surge Agency',
  description: 'A one minute video on adding your job photos and videos to your shared Google Drive folder.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://onboarding.thesurgeagency.com/photos' },
};

const GRID = {
  backgroundImage:
    'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
  backgroundSize: '44px 44px',
  maskImage: 'radial-gradient(ellipse 80% 70% at 50% 0%, #000 30%, transparent 75%)',
  WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 0%, #000 30%, transparent 75%)',
};

export default async function Page({ searchParams }) {
  const params = (await searchParams) || {};
  const one = (v) => (Array.isArray(v) ? v[0] : v) || '';
  const company = one(params.company).slice(0, 80);
  const folder = folderLink(one(params.f));
  const src = videoSrc();
  const wide = wideSrc();

  return (
    <main className="relative min-h-screen bg-surge-bg text-white">
      <div className="pointer-events-none absolute inset-0" style={GRID} aria-hidden="true" />
      <div className="relative mx-auto max-w-xl px-5 pb-20 pt-10 sm:pt-14 md:max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-surge-green">The Surge Agency</span>
        <h1 className="mt-3 font-display text-5xl uppercase leading-none tracking-wide sm:text-6xl">
          Add your job photos
        </h1>
        <p className="mt-4 text-white/60">
          {company ? `${company}, this` : 'This'} takes about two minutes from your phone. Real photos of your jobs are what we build your website, Google posts and ads from.
        </p>

        {src ? (
          // Portrait on phones, landscape on computers. Never autoplay: it plays with sound when tapped.
          <div className={`mt-8 overflow-hidden rounded-2xl border border-white/10 bg-black ${wide ? 'md:hidden' : ''}`}>
            <video
              src={src}
              poster={VIDEO.poster || undefined}
              controls
              playsInline
              preload="metadata"
              className="mx-auto block max-h-[80vh] w-full"
            />
          </div>
        ) : null}
        {wide ? (
          <div className="mt-8 hidden overflow-hidden rounded-2xl border border-white/10 bg-black md:block">
            <video
              src={wide}
              poster={VIDEO.widePoster || undefined}
              controls
              playsInline
              preload="metadata"
              className="block aspect-video w-full"
            />
          </div>
        ) : null}
        {src ? (
          <p className="mt-3 flex items-center gap-2 text-white/45"><PlayCircle size={16} className="text-surge-green" /> Watch how ({VIDEO.minutes} min). Turn your sound on.</p>
        ) : null}

        {folder ? (
          <a href={folder} target="_blank" rel="noopener noreferrer" className="cta-fill mt-8 inline-flex items-center gap-2 rounded-full border border-surge-green px-5 py-3 font-bold text-surge-green">
            <FolderOpen size={18} /> Open your folder
          </a>
        ) : null}

        <h2 className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-white/45">Step by step</h2>
        <ol className="mt-4 space-y-5">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full border border-surge-green/50 font-bold text-surge-green">{i + 1}</span>
              <span>
                <span className="block font-bold text-white">{s.title}</span>
                <span className="block text-white/60">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-2xl border border-surge-green/30 bg-surge-green/[0.07] p-4 sm:p-5">
          <div className="font-bold text-white">Every job, every time</div>
          <ul className="mt-2 grid grid-cols-2 gap-2 text-white/80">
            {RULES.map((r) => <li key={r} className="before:mr-2 before:text-surge-green before:content-['✓']">{r}</li>)}
          </ul>
          <p className="mt-3 text-white/55">Your logo, team and trucks go in the Company folder.</p>
        </div>

        <p className="mt-10 text-white/45">
          Stuck? Reply to our email, or call or text (619) 257-6251.
        </p>
      </div>
    </main>
  );
}
