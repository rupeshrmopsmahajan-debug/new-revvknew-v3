import { IconArrowUpRight } from '@tabler/icons-react'

const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

const DEFAULTS = {
  title: 'Ready to fill your calendar with qualified conversations?',
  text: 'Tell us about your pipeline goals and we’ll map the fastest route from first list to booked meeting.',
  cta: { label: 'Book a strategy call', href: '#contact' },
  stat: { value: '5.3K', label: 'meetings booked for B2B teams' },
  image: '/footer/cta-2.png',
}

export function CtaBanner({
  title = DEFAULTS.title,
  text = DEFAULTS.text,
  cta = DEFAULTS.cta,
  stat = DEFAULTS.stat,
  // avatars = DEFAULTS.avatars,
  image = DEFAULTS.image,
}) {
  return (
    <section className="section-padding">
      <div
        aria-labelledby="cta-banner-title"
        className="content-container relative isolate min-h-100 overflow-hidden rounded-2xl bg-primary text-primary-foreground shadow-md"
      >
        {/* 1. Matte base gradient in the brand color */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-40 bg-linear-to-r from-[color-mix(in_oklab,var(--primary),black_22%)] via-primary to-primary"
        />

        {/* 2. Photo: right side only, edge fades into the base */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-30 h-64 mask-[linear-gradient(to_top,black_55%,transparent)] md:inset-y-0 md:right-0 md:left-auto md:h-full md:w-[62%] md:mask-[linear-gradient(to_right,transparent,black_42%)]"
        >
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-right contrast-[1.06] saturate-[1.12]"
          />
          {/* Pulls the photo's light pink toward #c92d6a */}
        </div>

        {/* 3. Legibility gradient behind the text (desktop) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 hidden bg-linear-to-r from-primary via-primary/70 to-transparent md:block md:mask-[linear-gradient(to_right,black_45%,transparent_70%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-24 -z-10 size-96 rounded-full bg-white/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/3 bg-linear-to-l from-black/15 to-transparent"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.16] mix-blend-overlay"
          style={{ backgroundImage: NOISE }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/15 ring-inset"
        />

        <div className="relative flex min-h-72 flex-col justify-center p-6 pb-60 sm:p-8 sm:pb-60 md:pb-8 lg:p-12">
          <div className="max-w-xl md:max-w-[52%]">
            <h2
              id="cta-banner-title"
              className="text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.08] font-medium tracking-tight text-balance"
            >
              {title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-pretty text-primary-foreground/85 sm:text-lg">
              {text}
            </p>

            <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
              <a
                href={cta.href}
                className="btn group/cta flex items-center bg-background px-4 py-3 text-xl text-foreground/90 transition-colors duration-300 ease-out motion-reduce:transition-none"
              >
                {cta.label}
                <IconArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 motion-reduce:transform-none"
                />
              </a>

              <div className="flex items-center gap-3">
                <div
                  className="flex -space-x-2.5"
                  role="img"
                  aria-label="Customer avatars"
                >
                  {/* {avatars.map((person) => (
                  <Avatar key={person.name} {...person} />
                ))} */}
                  <div className="flex flex-wrap justify-center -space-x-3">
                    <img
                      className="size-10 rounded-full"
                      src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
                      alt="userImage1"
                    />
                    <img
                      className="size-10 rounded-full"
                      src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200"
                      alt="userImage2"
                    />
                    <img
                      className="size-10 rounded-full"
                      src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop"
                      alt="userImage3"
                    />
                  </div>
                </div>
                <p className="text-sm leading-tight text-primary-foreground/85">
                  <span className="block text-lg font-semibold text-primary-foreground tabular-nums">
                    {stat.value}
                  </span>
                  {stat.label}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
