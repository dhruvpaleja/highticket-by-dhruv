import { useEffect, useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { FACTS, ADS, FORMATS } from "./data.js";

const EASE = [0.22, 1, 0.36, 1];
const SHOT_MS = 2600;
const thumb = (id) => `img/yt/${id}.webp`;
const fmt = (n) => n.toLocaleString("en-US");

function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const C = motion[as];
  return (
    <C className={className} initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}>{children}</C>
  );
}

function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf, lenis;
    import("lenis").then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.1 });
      const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    });
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);
}

function KineticWords({ text, delay = 0, className = "" }) {
  return text.split(" ").map((w, i) => (
    <motion.span key={i} className={"inline-block pr-[0.22em] " + className}
      initial={{ opacity: 0, y: "0.55em", filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: EASE, delay: delay + i * 0.06 }}>{w}</motion.span>
  ));
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <img src="img/logo.svg" alt="High Ticket" className="h-[18px] w-auto md:h-[21px]" />
        <nav className="hidden items-center gap-7 text-[14.5px] font-medium text-white/65 md:flex">
          <a href="#hooks" className="hover:text-white">The hooks</a>
          <a href="#ads" className="hover:text-white">Six ads</a>
          <a href="#safe" className="hover:text-white">Ad-safe</a>
          <a href="#approach" className="hover:text-white">How I work</a>
        </nav>
        <a href="#ads" className="gold-bg rounded-full px-4 py-2 text-[14px] font-semibold text-ink transition hover:brightness-110 md:px-5">Play the ads</a>
      </div>
    </header>
  );
}

/* ---------- one shot on the phone ---------- */
function Shot({ ad, shot, hook, first }) {
  const text = first ? hook : shot.screen;
  if (shot.kind === "cta") {
    return (
      <div className="absolute inset-0 grid place-items-center bg-ink p-6 text-center">
        <div className="grid-bg absolute inset-0 opacity-60" />
        <div className="relative">
          <img src="img/logo.svg" alt="" className="mx-auto h-[15px] w-auto" />
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}
            className="h2 mt-6 text-[clamp(1.25rem,2vw,1.6rem)]">Learn the model<br /><span className="gold-text">step by step.</span></motion.p>
          <motion.span initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.25, duration: 0.5, ease: EASE }}
            className="gold-bg mt-6 inline-block rounded-full px-5 py-2.5 text-[13px] font-bold text-ink">{shot.screen}</motion.span>
          <p className="mt-5 text-[9.5px] leading-snug text-white/45">Results are not typical and vary. See full disclosure.</p>
        </div>
      </div>
    );
  }
  if (shot.kind === "text") {
    return (
      <div className="absolute inset-0 grid place-items-center bg-ink px-6 text-center">
        <div className="absolute inset-x-8 top-1/2 -translate-y-[5.5rem] gold-line" />
        <p className="h2 relative text-[clamp(1.3rem,2.1vw,1.75rem)]"><KineticWords text={text} className="gold-text" /></p>
      </div>
    );
  }
  const isAI = shot.kind === "ai";
  return (
    <div className="absolute inset-0">
      <img src={thumb(ad.id)} alt="" className={"kenburns absolute inset-0 h-full w-full object-cover " + (isAI ? "scale-150 blur-xl brightness-[.45] saturate-150 hue-rotate-[18deg]" : "brightness-[.8]")} />
      {isAI && <div className="ai-sheen absolute inset-0" />}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/75" />
      <p className="absolute inset-x-5 top-[13%] text-center text-[clamp(1.05rem,1.6vw,1.32rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-white [text-shadow:0_2px_14px_rgba(0,0,0,.6)]">
        <KineticWords text={text} />
      </p>
      {isAI ? (
        <div className="absolute inset-x-3 bottom-4 rounded-xl border border-gold/40 bg-black/60 p-2.5 backdrop-blur">
          <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold">AI shot · prompt</p>
          <p className="mt-1 line-clamp-3 text-[10.5px] leading-snug text-white/85">{shot.prompt}</p>
        </div>
      ) : (
        <p className="absolute inset-x-4 bottom-5 text-[11px] font-medium text-white/80">Brook, from “{ad.title}”</p>
      )}
    </div>
  );
}

/* ---------- the ad player ---------- */
function AdPhone({ ad, hookIx = 0, ar = "9 / 16", className = "", autoplay = true, onEnd }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { setI(0); }, [ad.id, hookIx]);
  useEffect(() => {
    if (!autoplay || paused) return;
    const t = setTimeout(() => {
      if (i + 1 >= ad.shots.length) { onEnd ? onEnd() : setI(0); } else setI(i + 1);
    }, SHOT_MS);
    return () => clearTimeout(t);
  }, [i, paused, autoplay, ad.id, hookIx]);
  const shot = ad.shots[i];
  return (
    <div className={className}>
      <div className="phone mx-auto">
        <div className="phone-screen" style={{ aspectRatio: ar }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <AnimatePresence mode="popLayout">
            <motion.div key={ad.id + i + hookIx} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}>
              <Shot ad={ad} shot={shot} hook={ad.hooks[hookIx]} first={i === 0} />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-3 top-2.5 z-10 flex gap-1">
            {ad.shots.map((_, k) => (
              <span key={k} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
                {k < i && <span className="block h-full w-full bg-white" />}
                {k === i && <motion.span key={ad.id + i + hookIx + String(paused)} className="block h-full bg-white" initial={{ width: paused ? "50%" : "0%" }} animate={{ width: paused ? "50%" : "100%" }} transition={{ duration: paused ? 0 : SHOT_MS / 1000, ease: "linear" }} />}
              </span>
            ))}
          </div>
          <span className="absolute right-3 top-6 z-10 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px] font-bold text-white/85 backdrop-blur">{shot.s}</span>
        </div>
      </div>
      <div className="mx-auto mt-3 flex max-w-[330px] gap-1.5">
        {ad.shots.map((x, k) => (
          <button key={k} onClick={() => setI(k)} aria-label={`Shot ${x.s}`}
            className={"flex-1 rounded-md py-1.5 text-[10.5px] font-bold transition " + (k === i ? "gold-bg text-ink" : "bg-white/8 text-white/55 ring-1 ring-white/10 hover:text-white")}>
            {x.kind === "ai" ? "AI" : x.kind === "brook" ? "Brook" : x.kind === "cta" ? "End" : "Type"}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- hero ---------- */
function Hero() {
  const [a, setA] = useState(0);
  return (
    <section className="hero-glow grain relative overflow-hidden">
      <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_70%_40%,#000,transparent)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 md:grid-cols-[1.15fr_.85fr] md:gap-16 md:px-8 md:pb-24 md:pt-16">
        <div>
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-3 py-1.5 text-[13px] font-semibold text-cream/90">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" /> An AI ad editor’s application, made for High Ticket
          </motion.p>
          <h1 className="display mt-6 text-[clamp(2.4rem,5vw,4.5rem)]">
            <KineticWords text="Your YouTube" delay={0.1} />
            <br />
            <KineticWords text="already wrote your" delay={0.25} />
            <br />
            <KineticWords text="next ads." delay={0.45} className="gold-text" />
          </h1>
          <Reveal delay={0.5} as="p" className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-white/65 md:text-[18px]">
            Brook’s most-watched videos are hooks that people already chose to click on. I took the top six and cut each one into a 15-second AI ad: shot by shot, with the prompt for every AI shot, three hooks to test, and versions that stay clear of income claims.
          </Reveal>
          <Reveal delay={0.6} className="mt-8 flex flex-wrap gap-3">
            <a href="#ads" className="gold-bg rounded-full px-6 py-3.5 text-[16px] font-semibold text-ink shadow-[0_12px_34px_-10px_rgba(213,179,86,.7)] transition hover:-translate-y-0.5">Play all six ads</a>
            <a href="#approach" className="rounded-full border-2 border-white/15 px-6 py-3.5 text-[16px] font-semibold transition hover:border-white/50">How I’d do the trial</a>
          </Reveal>
          <Reveal delay={0.7} className="mt-10 grid max-w-[560px] grid-cols-3 gap-3">
            {[[fmt(ADS[0].views), "views on the top hook"], ["6", "ads, storyboarded"], ["18", "hooks to test"]].map(([v, l]) => (
              <div key={l} className="rounded-2xl border border-white/10 bg-white/[.04] p-3.5 md:p-4">
                <p className="tabnum text-[26px] font-bold tracking-[-0.03em] md:text-[34px]">{v}</p>
                <p className="mt-1 text-[12px] leading-snug text-white/55 md:text-[13px]">{l}</p>
              </div>
            ))}
          </Reveal>
        </div>
        <motion.div initial={{ opacity: 0, y: 30, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.2 }}>
          <AdPhone ad={ADS[a]} className="w-[268px] md:w-[300px] mx-auto" onEnd={() => setA((a + 1) % ADS.length)} />
          <p className="mt-3 text-center text-[13px] text-white/50">Ad {a + 1} of 6 · from “{ADS[a].title}”</p>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- the hooks people already chose ---------- */
function Hooks() {
  const max = ADS[0].views;
  return (
    <section id="hooks" className="scroll-mt-16 border-t border-white/10 bg-coal px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">The hooks</p>
          <h2 className="h2 mt-3 text-[clamp(2rem,4.4vw,3.4rem)]">Free A/B tests, <span className="gold-text">already run.</span></h2>
          <p className="mt-5 text-[17px] leading-relaxed text-white/60">Every YouTube title is a hook that had to win a click. The ones below won the most on Brook’s channel. That’s the best place to start an ad: from a line people already picked.</p>
          <p className="mt-4 text-[17px] leading-relaxed text-white/60">The channel’s last long video went up on {FACTS.lastLong} and the last Short on {FACTS.lastShort}. The hooks still work, so the ads can keep them alive.</p>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0 space-y-2.5">
          {ADS.map((x, k) => (
            <div key={x.id} className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink p-3">
              <motion.div className="absolute inset-y-0 left-0 bg-gold/10" initial={{ width: 0 }} whileInView={{ width: (x.views / max) * 100 + "%" }} viewport={{ once: true }} transition={{ duration: 1.1, ease: EASE, delay: 0.08 * k }} />
              <div className="relative flex items-center gap-3">
                <img src={thumb(x.id)} alt="" className="h-12 w-[84px] shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14.5px] font-semibold">{x.title}</p>
                  <p className="text-[12px] text-white/45">{x.date}{x.flag ? " · hook needs an ad-safe version" : ""}</p>
                </div>
                <p className="tabnum shrink-0 text-[15px] font-bold text-gold">{fmt(x.views)}</p>
              </div>
            </div>
          ))}
          <p className="pt-1 text-[12px] text-white/40">Views from YouTube, 8 Dec 2026.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- the six ads ---------- */
function Ads() {
  const [a, setA] = useState(0);
  const [h, setH] = useState(0);
  const [f, setF] = useState(0);
  const ad = ADS[a];
  useEffect(() => { setH(0); }, [a]);
  return (
    <section id="ads" className="scroll-mt-16 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Six ads, shot by shot</p>
          <h2 className="h2 mt-3 text-[clamp(2rem,4.4vw,3.6rem)]">Pick a hook. <span className="gold-text">Watch it become an ad.</span></h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-white/60">Each ad opens on Brook (trust), cuts to AI shots (the idea, made visible), lands one line of type, then the free training. The blurred gold frames stand in for the AI shots, and the prompt for each one is on screen. Hover the phone to pause.</p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-6">
          {ADS.map((x, k) => (
            <button key={x.id} onClick={() => setA(k)} className={"group relative overflow-hidden rounded-2xl text-left ring-1 transition " + (k === a ? "ring-gold" : "ring-white/10 hover:ring-white/30")}>
              <img src={thumb(x.id)} alt="" className={"aspect-video w-full object-cover transition " + (k === a ? "" : "opacity-60 group-hover:opacity-90")} />
              <span className="block bg-coal px-2.5 py-2 text-[12px] font-semibold leading-snug"><span className="text-gold">Ad {k + 1}</span> · {fmt(x.views)} views</span>
            </button>
          ))}
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[360px_1fr] lg:gap-14">
          <div className="lg:sticky lg:top-24">
            <AdPhone ad={ad} hookIx={h} ar={FORMATS[f].ar} className="mx-auto w-[270px] md:w-[300px]" />
            <div className="mx-auto mt-4 flex w-fit rounded-full bg-white/5 p-1 ring-1 ring-white/10">
              {FORMATS.map((x, k) => (
                <button key={x.k} onClick={() => setF(k)} className={"relative rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition " + (k === f ? "text-ink" : "text-white/60 hover:text-white")}>
                  {k === f && <motion.span layoutId="fmtbg" className="gold-bg absolute inset-0 rounded-full" />}
                  <span className="relative">{x.k} {x.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/45">From “{ad.title}”</p>
            <p className="mt-4 text-[13px] font-bold text-gold">Three hooks to test</p>
            <LayoutGroup>
              <div className="mt-2 space-y-2">
                {ad.hooks.map((x, k) => (
                  <button key={x} onClick={() => setH(k)} className={"relative block w-full rounded-2xl p-4 text-left transition " + (k === h ? "text-ink" : "bg-white/[.04] ring-1 ring-white/10 hover:ring-white/30")}>
                    {k === h && <motion.span layoutId="hookbg" className="gold-bg absolute inset-0 rounded-2xl" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                    <span className="relative flex items-center gap-3">
                      <span className={"grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-bold " + (k === h ? "bg-ink text-gold" : "bg-white/10 text-white/70")}>{String.fromCharCode(65 + k)}</span>
                      <span className="text-[17px] font-bold leading-snug tracking-[-0.01em]">“{x}”</span>
                    </span>
                  </button>
                ))}
              </div>
            </LayoutGroup>

            <p className="mt-8 text-[13px] font-bold text-gold">The cut</p>
            <div className="mt-2 overflow-hidden rounded-2xl ring-1 ring-white/10">
              {ad.shots.map((x, k) => (
                <div key={k} className="grid grid-cols-[64px_1fr] gap-3 border-b border-white/10 bg-white/[.03] p-3.5 last:border-0 md:grid-cols-[72px_88px_1fr]">
                  <span className="tabnum text-[13px] font-bold text-white/70">{x.s}</span>
                  <span className={"hidden w-fit rounded-md px-2 py-0.5 text-[11px] font-bold md:block " + (x.kind === "ai" ? "gold-bg text-ink" : x.kind === "brook" ? "bg-green text-white" : "bg-white/10 text-white/80")}>
                    {x.kind === "ai" ? "AI SHOT" : x.kind === "brook" ? "BROOK" : x.kind === "cta" ? "END CARD" : "TYPE"}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold">{k === 0 ? ad.hooks[h] : x.screen}</span>
                    {x.prompt && <span className="mt-1 block text-[13px] leading-snug text-white/50">Prompt: {x.prompt}</span>}
                    {x.kind === "brook" && <span className="mt-1 block text-[13px] text-white/50">Brook on camera, from his video{x.t ? ` (around ${Math.floor(x.t / 60)}:${String(x.t % 60).padStart(2, "0")})` : ""}</span>}
                  </span>
                </div>
              ))}
            </div>
            {ad.flag && <p className="mt-4 rounded-2xl border border-gold/30 bg-gold/5 p-4 text-[14px] leading-relaxed text-cream/85"><b className="text-gold">Why the hook changed:</b> {ad.flag}</p>}
            <a href={`https://www.youtube.com/watch?v=${ad.id}`} target="_blank" rel="noreferrer" className="mt-5 inline-block text-[14px] font-semibold text-gold hover:underline">Watch the source video ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- ad-safe ---------- */
function Safe() {
  const rows = ADS.filter((x) => x.flag);
  return (
    <section id="safe" className="scroll-mt-16 border-y border-white/10 bg-coal px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Ad-safe hooks</p>
          <h2 className="h2 mt-3 text-[clamp(2rem,4.4vw,3.4rem)]">Keep the pull. <span className="gold-text">Lose the promise.</span></h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-white/60">A money number works on YouTube, but in a paid ad it can get the ad rejected or limited, and it fights the disclaimer you already show. So the ad keeps what made the title interesting and drops the result.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {rows.map((x, k) => (
            <Reveal key={x.id} delay={0.08 * k} className="rounded-[24px] border border-white/10 bg-ink p-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-white/40">YouTube title</p>
              <p className="mt-2 text-[19px] font-semibold text-white/55">{x.title}</p>
              <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.12em] text-gold">Ad hook</p>
              <p className="mt-2 text-[22px] font-bold leading-snug tracking-[-0.01em]">“{x.hooks[0]}”</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- approach ---------- */
function Approach() {
  const steps = [
    { t: "Start from a proven hook", d: "YouTube views are a free test. I start where people already clicked." },
    { t: "Make it ad-safe", d: "Same curiosity, no income promise. Three hooks per ad so you can test them." },
    { t: "Make the B-roll with AI", d: "I make AI video with Google Flow (Veo). For your paid trial I’d work in Higgsfield, since that’s what your team uses." },
    { t: "Cut it tight", d: "A new picture every two to three seconds, captions on every word, the end card in your gold." },
    { t: "Ship in every size", d: "9:16 for Reels and Shorts, 4:5 for feed, 1:1 when needed. Same edit, reframed." },
  ];
  return (
    <section id="approach" className="scroll-mt-16 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">How I’d approach the trial</p>
          <h2 className="h2 mt-3 text-[clamp(2rem,4.4vw,3.4rem)]">You asked how I think. <span className="gold-text">This is it.</span></h2>
        </Reveal>
        <div className="mt-10 grid gap-3 md:grid-cols-5">
          {steps.map((x, i) => (
            <Reveal key={x.t} delay={0.06 * i} className="relative rounded-[22px] border border-white/10 bg-white/[.03] p-5">
              <span className="gold-text text-[34px] font-bold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-[18px] font-bold leading-snug">{x.t}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-white/55">{x.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="px-5 pb-20 md:px-8">
      <Reveal className="hero-glow grain relative mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-gold/25 px-6 py-14 text-center md:py-20">
        <div className="relative">
          <h2 className="h2 mx-auto max-w-3xl text-[clamp(2.2rem,5vw,4rem)]">An editor first, <span className="gold-text">who goes deep on AI.</span></h2>
          <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-white/70">I’m Dhruv Paleja, applying for your AI Video Editor (Paid Ads) role. I edit in Premiere Pro, DaVinci Resolve and CapCut, I make AI video ads with Google Flow, and I’ve run Meta and Google ads myself, so I cut with the ad account in mind. Any hours work for me, and I can join immediately.</p>
          <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <a href="https://yatrimedia.com" target="_blank" rel="noreferrer" className="gold-bg flex-1 rounded-full py-4 text-[16px] font-semibold text-ink transition hover:-translate-y-0.5">See my editing portfolio</a>
            <a href="https://drive.google.com/drive/folders/187ORd6JUPCZPvcImdF42Nww8RJjVM_7t" target="_blank" rel="noreferrer" className="flex-1 rounded-full border-2 border-white/20 py-4 text-[16px] font-semibold transition hover:border-white/60">See my AI video ads</a>
          </div>
          <a href="mailto:chindhru@gmail.com?subject=AI%20Video%20Editor%20(Paid%20Ads)" className="mt-5 inline-block text-[14px] font-semibold text-gold hover:underline">chindhru@gmail.com</a>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 text-white/45">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-[13.5px] md:flex-row md:items-center md:justify-between md:px-8">
        <img src="img/logo.svg" alt="High Ticket" className="h-4 w-auto self-start opacity-80" />
        <p className="max-w-xl">Titles, views and dates from Brook Hiddink’s YouTube channel; brand colors and claims from highticket.io, 8 Dec 2026. Storyboards, hooks and prompts by Dhruv. The AI shots are described, not generated.</p>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-[12px]">Unsolicited concept by Dhruv Paleja · not High Ticket’s official site</p>
    </footer>
  );
}

export default function App() {
  useLenis();
  return (
    <>
      <div className="gold-bg py-1.5 text-center text-[12px] font-semibold text-ink">Concept by Dhruv Paleja · not High Ticket’s official site</div>
      <Nav />
      <main>
        <Hero />
        <Hooks />
        <Ads />
        <Safe />
        <Approach />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
