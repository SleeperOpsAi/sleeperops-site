import Icon from '../Icon.jsx';
import { PROJECTS } from '../content/projects.js';

const PATTERNS = [
  { t: 'Smart lead triage', d: 'Sort and score every inquiry so you only spend time on the ones worth your time.' },
  { t: 'Personal-sounding follow-up', d: 'Outreach that actually reads what the customer said, written in your voice, sent the moment it should be.' },
  { t: 'Applicant screening', d: 'Rank applicants on the things that matter for your role so hiring stops eating your week.' },
  { t: 'Quotes &amp; proposals on autopilot', d: 'A short intake from you, a fully-formatted proposal or quote out the other side. Minutes, not afternoons.' },
  { t: 'Reading PDFs &amp; forms for you', d: 'Pull the important details out of contracts, applications, invoices, and route them where they need to go.' },
  { t: 'Customer onboarding that adapts', d: 'A welcome flow that adjusts to what each new customer needs, instead of one rigid checklist for everyone.' },
  { t: 'Approvals without email chains', d: 'Route approvals to the right person, with a clean record of what got decided when.' },
  { t: 'Weekly reports that write themselves', d: "The Friday-afternoon report becomes an email that's already in your inbox." },
  { t: 'Inbox &amp; inquiry triage', d: 'Categorize, prioritize, and assign incoming work without anyone reading every message.' },
  { t: 'An AI helper for your team', d: 'An internal assistant trained on your docs, your pricing, your way of doing things — so new hires get up to speed faster.' },
  { t: 'Keeping data in sync', d: 'When the same info lives in five places, keep it consistent without anyone retyping it.' },
  { t: 'Audit trails &amp; compliance', d: 'Quietly capture who did what, when, in a way auditors and regulators recognize.' },
];

const [hcm, myth, flood] = PROJECTS;
const pad = (i) => String(i + 1).padStart(2, '0');
const scrollToWork = () => {
  const el = document.getElementById('work');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Home({ go }) {
  return (
    <main>
      {/* HERO */}
      <section className="ed-hero">
        <div className="wrap">
          <div className="ed-hero-grid ed-grid">
            <div className="mono ed-hero-kicker">Adam Cantwell — SleeperOps — Minneapolis</div>
            <h1 className="ed-hero-h1">
              Applied AI for enterprise HR, from someone who has run Oracle Cloud HCM from the inside.
            </h1>
            <div className="ed-hero-copy">
              <p className="ed-hero-lead">
                I'm a Director leading enterprise AI work for Oracle Cloud HCM at a 300,000-person company, after ten years configuring and running compensation and Core HR at scale. SleeperOps is where I take that work on directly: AI strategy, governance and validation for HR teams, and HCM implementation and compensation configuration from someone who has lived the edge cases.
              </p>
              <p className="ed-hero-second">
                I also build small, running systems for small businesses — a lead system for a real estate team, a résumé screener for an insurance agency. That's where the proof that I ship lives.
              </p>
              <div className="ed-hero-actions">
                <button className="btn btn-primary" onClick={() => go('contact')}>
                  Start a conversation
                  <Icon name="arrow-right" size={16} className="arrow" />
                </button>
                <button className="ed-textlink" onClick={scrollToWork}>See the work ↓</button>
              </div>
            </div>
            <figure className="ed-hero-photo">
              <img src="/family-photo.jpg" alt="Adam Cantwell" />
              <figcaption className="mono">Adam Cantwell, Minneapolis</figcaption>
            </figure>
          </div>
          <div className="ed-credrow mono">
            Oracle Cloud HCM · 10+ years · Compensation &amp; Core HR · Applied AI &amp; governance
          </div>
        </div>
      </section>

      {/* PROJECT SHOWCASES */}
      <section id="work" className="ed-work">
        <div className="wrap">
          <div className="ed-work-head ed-grid">
            <div className="mono ed-work-label">Selected work — 03</div>
            <p className="ed-work-statement">Three systems I built on my own time, and the discipline each one demonstrates.</p>
          </div>

          {/* 01 — two-column */}
          <article className="ed-proj ed-proj-1">
            <div className="ed-grid">
              <div className="ed-p1-left">
                <div className="mono ed-meta"><span>{pad(0)}</span><span>{hcm.kind}</span></div>
                <h3 className="ed-p1-name">{hcm.name}</h3>
                <p className="ed-p1-deck">{hcm.deck}</p>
              </div>
              <div className="ed-p1-right">
                <p className="ed-body">{hcm.body}</p>
              </div>
            </div>
            <ul className="ed-modules mono" aria-label="Named modules">
              {hcm.namedModules.map((m) => <li key={m}>{m}</li>)}
              <li>+ 11 more</li>
            </ul>
            <ol className="ed-sig-grid">
              {hcm.signals.map((sg, i) => (
                <li key={i}><span className="mono">{pad(i)}</span><span>{sg}</span></li>
              ))}
            </ol>
          </article>

          <hr className="rule ed-gap-a" />

          {/* 02 — full width, offset body */}
          <article className="ed-proj ed-proj-2">
            <div className="mono ed-meta"><span>{pad(1)}</span><span>{myth.kind}</span></div>
            <h3 className="ed-p2-name">{myth.name}</h3>
            <p className="ed-p2-deck">{myth.deck}</p>
            <div className="ed-grid">
              <p className="ed-body ed-p2-body">{myth.body}</p>
            </div>
            <ul className="ed-sig-row mono">
              {myth.signals.map((sg, i) => <li key={i}>{sg}</li>)}
            </ul>
          </article>
        </div>

        <hr className="rule ed-gap-b" />

        {/* 03 — inverted band */}
        <article className="ed-band">
          <div className="wrap">
            <div className="mono ed-meta"><span>{pad(2)}</span><span>{flood.kind}</span></div>
            <h3 className="ed-p3-name">{flood.name}</h3>
            <p className="ed-p3-deck">{flood.deck}</p>
            <div className="ed-grid ed-p3-cols">
              <p className="ed-body ed-p3-body">{flood.body}</p>
              <dl className="ed-defs">
                {flood.signals.map((sg, i) => (
                  <div key={i}><dt className="mono">{pad(i)}</dt><dd>{sg}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </article>
      </section>

      {/* WHY THIS IS DIFFERENT */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">What this means for you</div>
            <h2>
              I spent ten years on the client's side of the desk, not the agency's.
            </h2>
            <p className="head-sub">
              For ten years I've been the person inside large companies making technology decisions, building the systems, and watching what works. Here's what you get from someone with that background — working at your scale, not theirs.
            </p>
          </div>

          <div className="grid grid-2">
            <article className="callout">
              <span className="callout-num">01.</span>
              <h3>You're not getting an experiment</h3>
              <p>
                I've watched a lot of software get built at companies of 200, 700, and 300,000 employees — enough to know which ideas hold up and which ones look great in a demo and fall over in real life. You get the version that's already been pressure-tested somewhere else.
              </p>
            </article>
            <article className="callout">
              <span className="callout-num">02.</span>
              <h3>I think AND build — same person</h3>
              <p>
                Most consultants tell you what to do and leave you to find someone to build it. I do both. A lead-scoring system for a real estate team. A résumé-screener for an insurance agency. Real software, running every day, built by the same person who scoped it.
              </p>
            </article>
          </div>

          <div className="grid grid-2" style={{ marginTop: 24 }}>
            <article className="callout">
              <span className="callout-num">03.</span>
              <h3>If something's missing, I'll just build it</h3>
              <p>
                Inside a large enterprise recently, I noticed a job that needed doing and nobody had it. I made the case, the company created the role, and I took it. That's the same instinct I bring to your business: see the gap, build the fix, no waiting around.
              </p>
            </article>
          </div>
        </div>
      </section>

      <hr className="rule" />

      {/* SYSTEMS BUILT */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">What I build</div>
            <h2>
              Software that's already doing the work.
            </h2>
            <p className="head-sub">
              Two systems already running every day. Beyond those, the grid below is a snapshot of the kinds of problems I can take off your plate — not a menu to pick from. The actual build gets shaped around your specific situation.
            </p>
          </div>

          {/* Recently shipped — editorial, one case at a time */}
          <div style={{ marginBottom: 56 }}>
            <article className="case">
              <div className="case-body">
                <div className="case-index">01</div>
                <div className="eyebrow muted" style={{ marginBottom: 14 }}>In production · For a residential real estate team</div>
                <h3 className="case-title">Real estate lead system</h3>
                <p className="case-desc">
                  Every new lead gets sorted and scored 1–10 the moment it comes in — budget, timeline, location — and the hottest ones get a personal-sounding follow-up before the agent has even seen the email.
                </p>
              </div>
              <div className="case-stat">
                <div className="case-stat-num">1–10</div>
                <div className="case-stat-label">Every lead scored the moment it lands</div>
                <div className="case-stat-foot">Replaces manual triage — no more cold leads slipping through the cracks.</div>
              </div>
            </article>

            <article className="case">
              <div className="case-body">
                <div className="case-index">02</div>
                <div className="eyebrow muted" style={{ marginBottom: 14 }}>In production · For an independent insurance agency</div>
                <h3 className="case-title">Insurance agency résumé screener</h3>
                <p className="case-desc">
                  Applicants get scored on six things that matter for the role — experience, fit, availability, location, communication, intent — before anyone on the team opens a résumé.
                </p>
              </div>
              <div className="case-stat">
                <div className="case-stat-num">6</div>
                <div className="case-stat-label">Signals scored on every applicant</div>
                <div className="case-stat-foot">Replaces reading every résumé by hand — the team only sees the ones worth their time.</div>
              </div>
            </article>
          </div>

          {/* Range of patterns */}
          <div className="eyebrow muted" style={{ marginBottom: 24 }}>Other things I can take off your plate</div>
          <div className="patterns-grid">
            {PATTERNS.map((p, i) => (
              <div key={i} className="pattern-card">
                <div className="pattern-num">{String(i + 3).padStart(2, '0')}</div>
                <div className="pattern-title" dangerouslySetInnerHTML={{ __html: p.t }} />
                <div className="pattern-desc" dangerouslySetInnerHTML={{ __html: p.d }} />
              </div>
            ))}
          </div>

          <p className="muted" style={{ marginTop: 36, fontSize: 15, fontStyle: 'italic', fontFamily: 'var(--serif)', textAlign: 'center' }}>
            None of these are off-the-shelf packages. Every project starts with a real conversation about your business.
          </p>
        </div>
      </section>

      {/* PULL QUOTE */}
      <section className="section" style={{ background: 'var(--paper-2)', borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
        <div className="wrap-narrow">
          <p className="pull">
            <em>"You shouldn't have to choose between a $200/hr enterprise consultant and a freelancer who learned this last month. There's a middle path — and that's where I work."</em>
          </p>
          <div className="pull-attrib">— Adam Cantwell</div>
        </div>
      </section>

      {/* HOW WE WORK — the full three-step process lives on the Contact page */}
      <section className="section-tight">
        <div className="wrap-narrow center">
          <div className="eyebrow center" style={{ marginBottom: 16 }}>How working together actually works</div>
          <p className="display display-s" style={{ margin: '0 auto 26px', maxWidth: 620, textWrap: 'balance', color: 'var(--ink)' }}>
            The whole thing is three honest steps — no retainers, no black-box month.
          </p>
          <button className="btn btn-secondary" onClick={() => go('contact')}>
            Here's exactly how it works
            <Icon name="arrow-right" size={16} className="arrow" />
          </button>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section">
        <div className="wrap-narrow center">
          <div className="eyebrow center" style={{ marginBottom: 18 }}>If any of this sounds useful</div>
          <h2 className="display display-l" style={{ marginBottom: 24, textWrap: 'balance' }}>
            Let's grab <span className="italic" style={{ color: 'var(--clay)' }}>thirty minutes</span> and see if I can help.
          </h2>
          <p className="lead" style={{ maxWidth: 600, margin: '0 auto 32px' }}>
            No slide deck. No discovery script. Just a real conversation about what's slowing your business down — and whether I'm the right person to fix it. If I'm not, I'll say so.
          </p>
          <button className="btn btn-primary" onClick={() => go('contact')}>
            Start a conversation
            <Icon name="arrow-right" size={16} className="arrow" />
          </button>
        </div>
      </section>
    </main>
  );
}
