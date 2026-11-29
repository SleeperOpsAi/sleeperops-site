import Icon from '../Icon.jsx';
import { PROJECTS } from '../content/projects.js';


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
      <section className="ed-sec ed-top-rule">
        <div className="wrap">
          <div className="ed-grid ed-rail">
            <div className="mono ed-rail-label">How I work</div>
            <div className="ed-rail-main">
              <h2 className="ed-statement">
                I spent ten years on the client's side of the desk, not the agency's.
              </h2>
              <p className="ed-statement-sub">
                For ten years I've been the person inside large companies making technology decisions, building the systems, and watching what works. Here's what you get from someone with that background — working at your scale, not theirs.
              </p>
            </div>
          </div>

          <ol className="ed-rules">
            <li>
              <span className="mono ed-li-num">01</span>
              <h3 className="ed-li-title">You're not getting an experiment</h3>
              <p className="ed-li-body">
                I've watched a lot of software get built at companies of 200, 700, and 300,000 employees — enough to know which ideas hold up and which ones look great in a demo and fall over in real life. You get the version that's already been pressure-tested somewhere else.
              </p>
            </li>
            <li>
              <span className="mono ed-li-num">02</span>
              <h3 className="ed-li-title">I think AND build — same person</h3>
              <p className="ed-li-body">
                Most consultants tell you what to do and leave you to find someone to build it. I do both. A lead-scoring system for a real estate team. A résumé-screener for an insurance agency. Real software, running every day, built by the same person who scoped it.
              </p>
            </li>
            <li>
              <span className="mono ed-li-num">03</span>
              <h3 className="ed-li-title">If something's missing, I'll just build it</h3>
              <p className="ed-li-body">
                Inside a large enterprise recently, I noticed a job that needed doing and nobody had it. I made the case, the company created the role, and I took it. That's the same instinct I bring to your business: see the gap, build the fix, no waiting around.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* SMALL-BUSINESS TIER */}
      <section className="ed-sec-alt ed-sec">
        <div className="wrap">
          <div className="ed-grid ed-rail">
            <div className="mono ed-rail-label">Small business — in production</div>
            <div className="ed-rail-main">
              <h2 className="ed-statement">
                Two systems running every day for small businesses. Smaller projects, same discipline.
              </h2>
            </div>
          </div>

          <div className="ed-cases">
            <article className="ed-case">
              <div className="ed-case-stat">
                <div className="ed-case-num">1–10</div>
                <p className="ed-case-statlabel">Every lead scored the moment it lands</p>
                <p className="ed-case-foot">Replaces manual triage — no more cold leads slipping through the cracks.</p>
              </div>
              <div className="ed-case-main">
                <div className="mono ed-meta"><span>01</span><span>In production · For a residential real estate team</span></div>
                <h3 className="ed-case-title">Real estate lead system</h3>
                <p className="ed-body">
                  Every new lead gets sorted and scored 1–10 the moment it comes in — budget, timeline, location — and the hottest ones get a personal-sounding follow-up before the agent has even seen the email.
                </p>
              </div>
            </article>

            <article className="ed-case">
              <div className="ed-case-stat">
                <div className="ed-case-num">6</div>
                <p className="ed-case-statlabel">Signals scored on every applicant</p>
                <p className="ed-case-foot">Replaces reading every résumé by hand — the team only sees the ones worth their time.</p>
              </div>
              <div className="ed-case-main">
                <div className="mono ed-meta"><span>02</span><span>In production · For an independent insurance agency</span></div>
                <h3 className="ed-case-title">Insurance agency résumé screener</h3>
                <p className="ed-body">
                  Applicants get scored on six things that matter for the role — experience, fit, availability, location, communication, intent — before anyone on the team opens a résumé.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* PULL QUOTE */}
      <section className="ed-sec">
        <div className="wrap">
          <blockquote className="ed-quote">
            <p>"You shouldn't have to choose between a $200/hr enterprise consultant and a freelancer who learned this last month. There's a middle path — and that's where I work."</p>
            <span className="mono">— Adam Cantwell</span>
          </blockquote>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="ed-sec ed-top-rule">
        <div className="wrap">
          <div className="ed-cta-home">
            <div className="mono">Next step</div>
            <h2>Let's take thirty minutes and see if I can help.</h2>
            <p>
              No slide deck, no discovery script. Tell me what you're trying to get done — an AI initiative, an Oracle HCM problem, or the thing slowing your business down — and I'll tell you honestly whether I'm the right person for it.
            </p>
            <div className="ed-hero-actions">
              <button className="btn btn-primary" onClick={() => go('contact')}>
                Start a conversation
                <Icon name="arrow-right" size={16} className="arrow" />
              </button>
              <button className="ed-textlink" onClick={() => go('contact')}>How working together works →</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
