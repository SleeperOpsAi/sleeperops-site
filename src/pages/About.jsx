import Icon from '../Icon.jsx';

const TIMELINE = [
  {
    date: 'Director, Enterprise AI · Now',
    title: 'Leading AI for Oracle Cloud HCM',
    desc: "Leading enterprise AI work for Oracle Cloud HCM at a 300,000-employee company: where AI fits in HR processes, how it gets governed, and how it's validated before people rely on it.",
  },
  {
    date: 'Sr. Tech Product Manager · 2025',
    title: 'Leading a big HR rebuild',
    desc: "Running a years-long project to move a 300,000-employee company's compensation system off its old platform and onto Oracle Cloud. Strategy, configuration, governance, the lot. The kind of project that teaches you exactly how decisions get made — and where they go wrong.",
  },
  {
    date: 'Sr. Software Engineer · 2022—2025',
    title: 'Five compensation cycles, end to end',
    desc: (
      <>
        Built and ran five full annual compensation cycles for a global workforce. Deep, hands-on technical work in one of the most complex corners of enterprise HR software — the kind of role where edge cases find <em>you</em>.
      </>
    ),
  },
  {
    date: 'HRIS Manager · 2019—2022',
    title: 'Running comp for 270,000 people',
    desc: 'Owned compensation setup, releases, and reporting at a 270,000-employee company. Before that: administering Oracle ERP across HR, Finance, CRM, and Procurement; rolling out absence-management for companies from 700 to 23,000 employees.',
  },
  {
    date: 'Recent initiative',
    title: 'Built a brand-new product role',
    desc: 'Spotted that AI in HR needed a dedicated product owner inside a large enterprise. Made the internal case, advocated for it, and the role was created. That instinct — see a gap, fill it — is what I bring to client projects too.',
  },
];

export default function About({ go }) {
  const goWork = () => {
    go('home', 'work');
  };

  return (
    <main>
      {/* PAGE INTRO */}
      <section className="ed-intro">
        <div className="wrap">
          <div className="ed-grid">
            <span className="mono" style={{ gridColumn: '1 / -1' }}>About</span>
            <h1>Who you're actually hiring.</h1>
            <p>
              SleeperOps is one person. Here's who that person is, where the experience comes from, and why this practice exists at all.
            </p>
          </div>
        </div>
      </section>

      {/* PORTRAIT + INTRO */}
      <section className="ed-sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="ed-founder">
            <div className="ed-founder-side">
              <figure className="ed-founder-photo">
                <img src="/family-photo.jpg" alt="Adam Cantwell" />
              </figure>
              <div className="ed-founder-meta">
                <div>
                  <span className="mono">Based in</span>
                  <span className="val">Minneapolis</span>
                </div>
                <div>
                  <span className="mono">Years in the field</span>
                  <span className="val">10+</span>
                </div>
              </div>
            </div>

            <div className="ed-founder-main">
              <h2 className="ed-founder-h">
                Adam Cantwell — Director of enterprise AI, builder, neighbor.
              </h2>
              <p className="ed-fp">
                For the last ten years I've built software inside companies of every shape and size. A 200-person business. A 700-person mid-market firm. And now a global company of 300,000+ employees. The same kinds of problems show up at every scale — they just dress up differently.
              </p>
              <p className="ed-fp">
                The deep specialty is Oracle Cloud HCM, the big HR software a lot of large companies run on. I've spent years setting up and running it for hundreds of thousands of employees. That's the credential. But the skills it takes to do that well — understanding how a business actually works, designing for the weird edge cases, building software people will actually use — those skills travel. They work just as well for a sales operation, a hiring pipeline, a quoting workflow, or a customer onboarding flow.
              </p>
              <p className="ed-fp">
                Recently I noticed a job inside a large enterprise that nobody owned — someone needed to lead AI work for Oracle Cloud HCM as a real product. I made the case internally, the company created the role, and I took it. I'm now the Director leading that work. That's how I tend to operate: see the gap, make the case, build the thing.
              </p>
              <p className="ed-fp">
                SleeperOps is the practice I run alongside that work. Most of it is enterprise — applied AI and Oracle Cloud HCM for HR teams who want someone who has done it from the inside. Some of it is small business, where the same care goes into a lead system or a hiring screener for an owner without a Fortune-500 budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BACKGROUND TIMELINE */}
      <section className="ed-sec ed-sec-alt">
        <div className="wrap">
          <div className="ed-grid ed-rail">
            <div className="mono ed-rail-label">Background</div>
            <div className="ed-rail-main">
              <h2 className="ed-statement">Where did all this experience come from?</h2>
            </div>
          </div>

          <ol className="ed-timeline">
            {TIMELINE.map((t) => (
              <li key={t.date}>
                <div className="mono ed-tl-date">{t.date}</div>
                <div className="ed-tl-main">
                  <h3 className="ed-tl-title">{t.title}</h3>
                  <p className="ed-body">{t.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Toolbox */}
          <div className="ed-grid ed-toolbox">
            <div className="mono ed-rail-label">The toolbox · always evolving</div>
            <div className="ed-rail-main">
              <h3>I learn fast. You pay less.</h3>
              <p>
                On my own time I build systems with the same discipline I bring to client work — an Oracle HCM knowledge assistant, a dynasty fantasy football decision system, an NFL prediction engine. They're written up under <button className="ed-inlink" onClick={goWork}>Selected work</button> on the home page.
              </p>
              <p>
                The practical upside for you: I'm not married to one platform or one trick. Every new thing I learn means a better-fit fix for the next client — at a friendlier price. Curiosity is the cheap part of this job.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PERSONAL */}
      <section className="ed-sec">
        <div className="wrap">
          <div className="ed-grid ed-rail">
            <div className="mono ed-rail-label">The personal part</div>
            <div className="ed-rail-main">
              <h2 className="ed-statement" style={{ marginBottom: 32 }}>Why I do any of this.</h2>
              <p className="ed-fp-lite">
                I'm a local guy in Minneapolis. My wife and I were married in 2020 and we have two kids. They are loud, wonderful, and excellent at reminding me what actually matters at the end of a workday.
              </p>
              <p className="ed-fp-lite">
                SleeperOps is the practice I run alongside my day job, and I run it for them. The hope is that someday it grows into something more for our family — a thing I built that quietly takes care of the people I love.
              </p>
              <p className="ed-fp-lite">
                Until then, every project is one small step in that direction. Which is a long way of saying: I take your work seriously, because the stakes are personal on my end too. Your problem becomes my problem. I'll treat it like that.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="ed-sec-tight">
        <div className="wrap">
          <blockquote className="ed-quote ed-quote-quiet">
            <p>"The hard part of any system isn't picking the technology. It's understanding the actual work well enough to know what to leave out."</p>
            <span className="mono">How I think about the work</span>
          </blockquote>
        </div>
      </section>

      {/* CTA — one line, heading left / button right */}
      <section className="ed-sec">
        <div className="wrap">
          <div className="ed-cta-line">
            <div>
              <h2>Want to talk it through?</h2>
              <p>Thirty minutes, no agenda. Worst case, you get a second opinion. Best case, we figure out what's worth building.</p>
            </div>
            <button className="btn btn-primary" onClick={() => go('contact')}>
              Start a conversation
              <Icon name="arrow-right" size={16} className="arrow" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
