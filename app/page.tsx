import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { COURSES, TRACKS } from "@/lib/courses";
import { Logo } from "@/components/Logo";
import { PixelSun } from "@/components/PixelSun";
import { EnquiryForm } from "@/components/EnquiryForm";

const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

// Inline SVGs for tools with no reliable devicon
const EXCEL_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='6' fill='%23217346'/%3E%3Cpath d='M28 12h12v24H28z' fill='%23fff' opacity='.15'/%3E%3Ctext x='8' y='32' font-family='Arial' font-weight='bold' font-size='22' fill='%23fff'%3EX%3C/text%3E%3C/svg%3E`;
const SAP_SVG   = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='6' fill='%230070f2'/%3E%3Ctext x='5' y='32' font-family='Arial' font-weight='bold' font-size='20' fill='%23fff'%3ESAP%3C/text%3E%3C/svg%3E`;
const PBI_SVG   = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='6' fill='%23f2c811'/%3E%3Crect x='10' y='28' width='8' height='12' rx='2' fill='%23333'/%3E%3Crect x='20' y='20' width='8' height='20' rx='2' fill='%23333'/%3E%3Crect x='30' y='12' width='8' height='28' rx='2' fill='%23333'/%3E%3C/svg%3E`;
const CDR_SVG   = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='6' fill='%23006B38'/%3E%3Ctext x='6' y='32' font-family='Arial' font-weight='bold' font-size='16' fill='%23fff'%3ECDR%3C/text%3E%3C/svg%3E`;
const CAD_SVG   = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='6' fill='%23e51937'/%3E%3Ctext x='4' y='32' font-family='Arial' font-weight='bold' font-size='14' fill='%23fff'%3EAutoCAD%3C/text%3E%3C/svg%3E`;
const PC_SVG    = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='6' fill='%230078d4'/%3E%3Crect x='8' y='10' width='32' height='22' rx='2' fill='none' stroke='%23fff' stroke-width='2.5'/%3E%3Crect x='18' y='34' width='12' height='4' rx='1' fill='%23fff'/%3E%3C/svg%3E`;
const ENG_SVG   = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='6' fill='%234f46e5'/%3E%3Ctext x='8' y='30' font-family='Arial' font-size='22' fill='%23fff'%3E%F0%9F%97%A3%EF%B8%8F%3C/text%3E%3C/svg%3E`;

const COURSE_LOGO: Record<string, string> = {
  // foundations — no devicon, use inline SVG
  "basic-computer":  PC_SVG,
  "dca":             PC_SVG,
  "pgdca":           PC_SVG,
  // office
  "ms-office":       `${CDN}/windows8/windows8-original.svg`,
  "tally-gst":       `${CDN}/google/google-original.svg`,   // closest available; swap when Tally SVG is added to /public
  "advance-excel":   EXCEL_SVG,
  "sap-fico":        SAP_SVG,
  "power-bi":        PBI_SVG,
  // programming — all have reliable devicons
  "python":          `${CDN}/python/python-original.svg`,
  "java":            `${CDN}/java/java-original.svg`,
  "c-cpp":           `${CDN}/cplusplus/cplusplus-original.svg`,
  "html":            `${CDN}/html5/html5-original.svg`,
  // design
  "photoshop":       `${CDN}/photoshop/photoshop-original.svg`,
  "coreldraw":       CDR_SVG,
  "illustrator":     `${CDN}/illustrator/illustrator-original.svg`,
  "autocad":         CAD_SVG,
  // language
  "spoken-english":  ENG_SVG,
};

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-7 text-[0.9375rem] font-medium md:flex">
            <a href="#courses" className="hover:text-blue">Courses</a>
            <a href="#learning" className="hover:text-blue">How we teach</a>
            <a href="#visit" className="hover:text-blue">Visit us</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#enquiry" className="btn btn-quiet btn-sm hidden sm:inline-flex">Enquire</a>
            <Link href="/login" className="btn btn-navy btn-sm">Student login</Link>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
          <div>
            <div>
              <p lang="kn" className="font-kannada text-[clamp(3.5rem,9vw,6.5rem)] font-extrabold leading-none text-navy">
                {BRAND.kannada}
              </p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-blue">
                {BRAND.name}
              </p>
            </div>
            <h1 className="font-display mt-3 text-[clamp(2.25rem,5.2vw,3.75rem)] font-bold leading-[1.05] tracking-tight text-ink">
              Learn today,<br />earn tomorrow.
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg text-mute">
              Tally with GST, SAP, Advance Excel, programming, design, typing and Spoken English. Taught live, in the lab, in Bommanahalli, Bengaluru.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#enquiry" className="btn btn-primary">Enquire about a course</a>
              <Link href="/login" className="btn btn-quiet">Student login</Link>
            </div>
            <p className="mt-6 text-sm text-mute">Open to all ages. SSLC and PUC students welcome, passed or not.</p>
          </div>
          <PixelSun className="w-full" />
        </section>

        <section id="courses" className="border-t border-line bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
            <h2 className="font-display max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
              {COURSES.length} courses, from first click to first job
            </h2>
            <div className="mt-10 divide-y divide-line border-y border-line">
              {TRACKS.map((track) => {
                const list = COURSES.filter((c) => c.track === track.id);
                return (
                  <div key={track.id} className="py-8">
                    <div className="mb-5">
                      <h3 className="font-display text-xl font-bold text-navy">{track.title}</h3>
                      <p className="mt-1 text-sm text-mute">{track.blurb}</p>
                    </div>
                    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                      {list.map((c) => (
                        <li key={c.slug} className="flex flex-col gap-3 rounded-xl border border-line bg-paper p-4">
                          <img
                            src={COURSE_LOGO[c.slug]}
                            alt=""
                            width={36}
                            height={36}
                            className="h-9 w-9 object-contain"
                          />
                          <div>
                            <p className="font-display text-sm font-bold text-ink leading-snug">{c.title}</p>
                            <p className="mt-1 text-xs text-mute leading-snug">{c.summary}</p>
                          </div>
                          <span className="mt-auto inline-block self-start rounded-full bg-navy-soft px-2 py-0.5 text-xs font-semibold text-navy">
                            {c.duration}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="learning" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
            <h2 className="font-display max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">How we teach</h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-3">
              {BRAND.promises.map((p) => (
                <li key={p.title} className="panel p-6">
                  <p className="font-display text-lg font-bold text-navy">{p.title}</p>
                  <p className="mt-2 text-mute">{p.body}</p>
                </li>
              ))}
            </ul>
            <ul className="mt-8 flex flex-wrap gap-3">
              {BRAND.perks.map((perk) => (
                <li key={perk} className="rounded-full bg-navy-soft px-3 py-1 text-sm font-semibold text-navy">{perk}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="visit" className="border-t border-line bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Visit us</h2>
            <address className="mt-6 not-italic">
              {BRAND.address.map((line) => (
                <p key={line} className="text-mute">{line}</p>
              ))}
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={BRAND.telUrl} className="btn btn-navy">{BRAND.phoneDisplay}</a>
              <a href={BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">WhatsApp</a>
              <a href={BRAND.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">Open in Maps</a>
            </div>
          </div>
        </section>

        <section id="enquiry" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Left — trust content */}
              <div>
                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Enquire about a course</h2>
                <p className="mt-3 text-lg text-mute">Fill in the form and we will call you back. No commitment needed.</p>
                <ul className="mt-8 flex flex-col gap-4">
                  {BRAND.promises.map((p) => (
                    <li key={p.title} className="flex gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-soft text-navy text-xs font-bold">✓</span>
                      <div>
                        <p className="font-semibold text-ink">{p.title}</p>
                        <p className="text-sm text-mute">{p.body}</p>
                      </div>
                    </li>
                  ))}
                </ul>

              </div>
              {/* Right — form */}
              <div>
                <EnquiryForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-navy text-white">
        <div className="mx-auto max-w-6xl px-5 py-12 lg:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {/* Col 1 — brand */}
            <div>
              <Logo />
              <p className="mt-3 text-sm text-sky-soft">{BRAND.tagline}</p>
              <p className="mt-4 text-sm text-sky-soft">Open to all ages. SSLC and PUC students welcome, passed or not.</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {BRAND.perks.map((perk) => (
                  <li key={perk} className="rounded-full border border-white/20 px-2 py-0.5 text-xs text-sky-soft">{perk}</li>
                ))}
              </ul>
            </div>
            {/* Col 2 — quick links */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-white/50">Quick links</p>
              <ul className="mt-4 flex flex-col gap-2 text-sm">
                <li><a href="#courses" className="text-sky-soft hover:text-white">Courses</a></li>
                <li><a href="#learning" className="text-sky-soft hover:text-white">How we teach</a></li>
                <li><a href="#visit" className="text-sky-soft hover:text-white">Visit us</a></li>
                <li><a href="#enquiry" className="text-sky-soft hover:text-white">Enquire</a></li>
                <li><Link href="/login" className="text-sky-soft hover:text-white">Student login</Link></li>
              </ul>
            </div>
            {/* Col 3 — contact */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-white/50">Contact</p>
              <address className="mt-4 not-italic text-sm text-sky-soft flex flex-col gap-1">
                {BRAND.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={BRAND.telUrl} className="text-sm font-semibold text-white hover:text-sky-soft">{BRAND.phoneDisplay}</a>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-quiet btn-sm">WhatsApp</a>
                <a href={BRAND.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-quiet btn-sm">Open in Maps</a>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-white/40">
            <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
            <p>Bommanahalli, Bengaluru 560068</p>
          </div>
        </div>
      </footer>
    </>
  );
}
