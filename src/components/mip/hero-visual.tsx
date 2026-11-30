/** Ilustración técnica del hero MIP — no representa instalaciones propias. */
export function MipHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden>
      <div className="landing-hero-panel relative aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-sm border border-white/10 bg-[#172636] shadow-2xl shadow-black/40 lg:ml-auto lg:max-w-none">
        <svg className="absolute inset-0 h-full w-full text-white/[0.07]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="mip-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mip-grid)" />
        </svg>

        <svg
          viewBox="0 0 280 340"
          className="absolute inset-x-0 top-8 mx-auto h-[70%] w-[78%] text-primary/90"
          fill="none"
        >
          <rect x="24" y="40" width="160" height="210" rx="4" stroke="currentColor" strokeWidth="1.6" opacity="0.85" />
          <path d="M40 70h128M40 92h96M40 114h110" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
          <circle cx="52" cy="148" r="8" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="92" cy="148" r="8" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="132" cy="148" r="8" stroke="currentColor" strokeWidth="1.4" />
          <path d="M60 148h24M100 148h24" stroke="currentColor" strokeWidth="1.2" />
          <rect x="40" y="178" width="128" height="48" rx="3" stroke="currentColor" strokeWidth="1.3" opacity="0.7" />
          <path d="M200 88h48v120h-48" stroke="currentColor" strokeWidth="1.5" opacity="0.75" />
          <path d="M212 112h24M212 132h24M212 152h16" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
          <path d="M48 268h184" stroke="currentColor" strokeWidth="1.4" opacity="0.4" />
        </svg>

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-gradient-to-t from-black/50 to-transparent p-5">
          <p className="font-headline text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Industrial Partners
          </p>
          <p className="mt-1 text-sm font-medium text-white/90">Oportunidad + estructura + oficio</p>
        </div>
        <div className="landing-hero-scan pointer-events-none absolute inset-0 opacity-40" />
      </div>
    </div>
  );
}
