import Icon from '../Icon.jsx';

const ENTERPRISE = [
  {
    num: '01',
    title: 'Applied AI in enterprise HR',
    note: "Where AI earns its place in HR work, and where it doesn't.",
    examples: [
      "Picking the HR use cases where AI holds up, and saying no to the ones that don't",
      'Designing retrieval-based assistants over your HR documentation',
      'Pilots scoped so the result is measurable, not a demo',
    ],
  },
  {
    num: '02',
    title: 'AI governance & validation',
    note: 'Proving an AI system works before people rely on it.',
    examples: [
      'Validation plans: what "working" means, tested against real sources',
      'PII handling and data-boundary review',
      'Release gates and checks that keep a system honest after launch',
      'Plain-language documentation for risk, legal and HR leadership',
    ],
  },
  {
    num: '03',
    title: 'Oracle Cloud HCM implementation & configuration',
    note: 'My original specialty: ten years, five full compensation cycles.',
    examples: [
      'Compensation and Core HR configuration',
      'Implementation strategy & risk review',
      'Migration planning off legacy platforms',
      'Standing in as an interim product lead',
    ],
  },
];

const SMALL = [
  {
    num: '01',
    title: 'Lead capture & follow-up',
    note: 'Already built and running for a residential real estate team.',
    examples: [
      'Pulling every new lead into one place — forms, calls, emails, walk-ins',
      'Scoring them so you know which ones to call first',
      'A personal-sounding follow-up sent automatically',
      "Clean handoff to your CRM (or building one if you don't have one yet)",
    ],
  },
  {
    num: '02',
    title: 'Hiring & résumé screening',
    note: 'Already built and running for an insurance agency.',
    examples: [
      'Applications collected from wherever they come in',
      'Each one scored on the things that matter for your role',
      'Assessments and next steps sent automatically to the strong ones',
      'Interviews scheduled without the email back-and-forth',
    ],
  },
  {
    num: '03',
    title: 'The repetitive thing eating your week',
    note: "Shaped around whatever's actually slowing you down.",
    examples: [
      'That weekly report someone spends a half-day on',
      'Data that lives in two systems and never matches',
      'Approvals stuck in long email threads',
      'Quotes, proposals, and intake forms generated for you',
    ],
  },
];

function Areas({ items }) {
  return (
    <ol className="ed-areas">
      {items.map((w) => (
        <li key={w.num} className="ed-area">
          <span className="mono ed-area-num">{w.num}</span>
          <div className="ed-area-head">
            <h3 className="ed-area-title">{w.title}</h3>
            <p className="ed-area-note">{w.note}</p>
          </div>
          <ul className="ed-area-ex">
            {w.examples.map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </li>
      ))}
    </ol>
  );
}

export default function Services({ go }) {
  const goProof = () => {
    go('home', 'work');
  };

  return (
    <main>
      {/* PAGE INTRO */}
      <section className="ed-intro">
        <div className="wrap">
          <div className="ed-grid">
            <span className="mono" style={{ gridColumn: '1 / -1' }}>Services</span>
            <h1>Two kinds of work, one standard.</h1>
            <p>
              Most of my work is enterprise: applied AI and Oracle Cloud HCM for HR teams. I also take on a few small-business builds, because shipping real systems for real owners keeps me honest. Either way it's one project at a time, and I'll tell you up front if I'm not the right person.
            </p>
          </div>
        </div>
      </section>

      {/* TIER 1 — ENTERPRISE */}
      <section className="ed-tier1 ed-sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="ed-grid ed-tier-head">
            <div className="mono ed-tier-label">Enterprise</div>
            <div className="ed-tier-main">
              <h2 className="ed-tier-h">Applied AI and Oracle Cloud HCM</h2>
              <p className="ed-tier-sub">For HR and HRIS teams at mid-market and enterprise companies.</p>
            </div>
          </div>
          <Areas items={ENTERPRISE} />
          <p className="ed-proof">
            <button className="ed-textlink" onClick={goProof}>See the Oracle HCM AI Assistant →</button>
          </p>
        </div>
      </section>

      {/* TIER 2 — SMALL BUSINESS */}
      <section className="ed-tier2 ed-sec-alt ed-sec-tight">
        <div className="wrap">
          <div className="ed-grid ed-tier-head">
            <div className="mono ed-tier-label">Small business</div>
            <div className="ed-tier-main">
              <h2 className="ed-tier-h">Systems that run every day</h2>
              <p className="ed-tier-sub">Smaller projects, same discipline. This is where I prove I ship.</p>
            </div>
          </div>
          <Areas items={SMALL} />
        </div>
      </section>

      {/* THE WAY I WORK */}
      <section className="ed-sec">
        <div className="wrap">
          <div className="ed-grid ed-rail">
            <div className="mono ed-rail-label">How I think about the work</div>
            <div className="ed-rail-main">
              <h2 className="ed-statement">Big-company thinking, sized to the job.</h2>
              <p className="ed-statement-sub">
                The habits I picked up building software for big organizations don't disappear when the project gets smaller — they just become more useful, because you don't have a team of twenty to clean up after a bad call.
              </p>
            </div>
          </div>

          <ul className="ed-2x2">
            <li>
              <h3 className="ed-h3">Map it out before building anything</h3>
              <p className="ed-p">
                Most software projects go wrong because someone picked a tool before they understood the work. I sketch the whole thing on paper first — where information flows, who decides what, what happens when something unexpected comes in. The cheap part of the project, done first.
              </p>
            </li>
            <li>
              <h3 className="ed-h3">The right tool, not my favorite tool</h3>
              <p className="ed-p">
                The AI and workflow landscape changes every couple of months. I commit to your problem, not to a particular tool. The only question I really care about: will this still be working in six months without me touching it?
              </p>
            </li>
            <li>
              <h3 className="ed-h3">Built so your team can run it</h3>
              <p className="ed-p">
                I write everything down in plain language. You and your team can run the system without me. I'd rather build something you understand than something that keeps me on retainer forever. (You'll still know where to find me if you need me.)
              </p>
            </li>
            <li>
              <h3 className="ed-h3">Designed for the weird cases</h3>
              <p className="ed-p">
                The reason software gets a bad reputation isn't the normal cases — it's the 10% that don't fit the pattern. Spending a decade in enterprise software teaches you to expect those up front, instead of patching them in a panic after launch.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* WHAT YOU GET — the tangible deliverables, not the process */}
      <section className="ed-sec ed-sec-alt">
        <div className="wrap">
          <div className="ed-grid ed-rail">
            <div className="mono ed-rail-label">What you actually get</div>
            <div className="ed-rail-main">
              <h2 className="ed-statement">One person. One proposal. One working system that's yours to keep.</h2>
              <p className="ed-statement-sub">
                Not a slide deck and an invoice. Here's the actual stuff that ends up in your hands.
              </p>
            </div>
          </div>

          <div className="ed-3col">
            <div>
              <span className="mono">In your inbox</span>
              <h3 className="ed-h3">A written proposal, yours to keep</h3>
              <p className="ed-p">
                A short document you can actually hold onto — the problem in plain English, exactly what I'd build, a timeline, and one fixed price. Sit on it, share it with a partner, or shop it around. It's yours whether or not we work together.
              </p>
            </div>
            <div>
              <span className="mono">As it's built</span>
              <h3 className="ed-h3">A working system you test with your own data</h3>
              <p className="ed-p">
                Not a black-box month and a big reveal — running software you can log into at real checkpoints. You put your own real data through it, and you sign off before anything goes live.
              </p>
            </div>
            <div>
              <span className="mono">At handoff</span>
              <h3 className="ed-h3">A handoff package, not a dependency</h3>
              <p className="ed-p">
                A plain-English guide to how it all works, your team walked through it, and thirty days of me on call while it settles in. When it's done, the system and its documentation are yours to own outright.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING NOTE */}
      <section className="ed-sec-tight">
        <div className="wrap">
          <div className="ed-grid ed-rail">
            <div className="mono ed-rail-label">Pricing</div>
            <div className="ed-rail-main">
              <p className="ed-serif-p">
                Every project is priced for the actual work. A small lead system and a multi-month consulting project aren't the same number, and shouldn't be. You'll see a fixed price in your proposal before anything is signed — so there are no surprises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA — split */}
      <section className="ed-sec">
        <div className="wrap">
          <div className="ed-grid ed-cta-split">
            <div className="ed-cta-split-l">
              <div className="mono">Get in touch</div>
              <h2>Think I could help with yours?</h2>
            </div>
            <div className="ed-cta-split-r">
              <p>
                Send a quick note describing what's slowing you down. I'll reply personally, and I'll tell you honestly if it's something I can help with.
              </p>
              <button className="btn btn-primary" onClick={() => go('contact')}>
                Start a conversation
                <Icon name="arrow-right" size={16} className="arrow" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
