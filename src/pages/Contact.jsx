import { useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import Icon from '../Icon.jsx';

const FORWARD_EMAIL = 'Adam_cantwell@sleeperops.com';

const HELP_OPTIONS = [
  'Applied AI in HR',
  'AI governance & validation',
  'Oracle Cloud HCM',
  'Getting more out of leads',
  'Hiring & screening',
  'The repetitive thing eating my week',
  'Exploring AI — not sure where to start',
  "Honestly, I'm not sure yet — let's talk",
];

const CONTACT_PREF = [
  { key: 'email', label: 'Email reply' },
  { key: 'call', label: 'Schedule a call' },
];

export default function Contact({ go }) {
  const [state, handleSubmit] = useForm('xdajagdp');
  const [pref, setPref] = useState('email');
  const [firstName, setFirstName] = useState('');

  if (state.succeeded) {
    return (
      <main>
        <section className="ed-intro">
          <div className="wrap">
            <div className="ed-grid">
              <span className="mono" style={{ gridColumn: '1 / -1' }}>Got it. Thank you.</span>
              <h1>Thanks, {firstName || 'friend'}. I'll be in touch.</h1>
              <p>
                Your note is on its way. You'll hear back from <strong>{FORWARD_EMAIL}</strong> within
                one business day — usually a lot sooner. If it sounds like a fit, the next step is just
                a thirty-minute conversation.
              </p>
            </div>
            <div className="ed-success-action">
              <button className="ed-textlink" onClick={() => go('home')}>
                Back to home &rarr;
              </button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="ed-intro">
        <div className="wrap">
          <div className="ed-grid">
            <span className="mono" style={{ gridColumn: '1 / -1' }}>Let's talk</span>
            <h1>You'll hear back from a real person.</h1>
            <p>
              Tell me what you're working on — an AI initiative, an Oracle HCM problem, or what's slowing your business down. I'll get back to you within one business day —
              from a real person, not a CRM — and tell you honestly whether I think I can help.
            </p>
          </div>
        </div>
      </section>

      <section className="ed-sec" style={{ paddingTop: 0 }}>
        <div className="wrap contact-grid">
          <form className="ed-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  placeholder="First and last"
                  onChange={(e) => setFirstName(e.target.value.split(' ')[0])}
                />
                <ValidationError field="name" errors={state.errors} className="ed-field-err" />
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  placeholder="you@company.com"
                />
                <ValidationError field="email" errors={state.errors} className="ed-field-err" />
              </div>

              <div className="field span-2">
                <label htmlFor="company">Company or practice (optional)</label>
                <input
                  id="company"
                  type="text"
                  name="company"
                  placeholder="What you're running"
                />
              </div>

              <div className="field span-2">
                <label htmlFor="help">What you'd like help with</label>
                <select id="help" name="help" required>
                  <option value="">Pick whatever's closest (we can refine later)</option>
                  {HELP_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
                <ValidationError field="help" errors={state.errors} className="ed-field-err" />
              </div>

              <div className="field span-2">
                <label htmlFor="message">What's going on?</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="What's slowing you down? What have you already tried? What would great look like?"
                />
                <ValidationError field="message" errors={state.errors} className="ed-field-err" />
              </div>

              <div className="field span-2">
                <label>Preferred next step</label>
                <div className="radio-row">
                  {CONTACT_PREF.map((p) => (
                    <label
                      key={p.key}
                      className={pref === p.key ? 'selected' : ''}
                      onClick={(e) => { e.preventDefault(); setPref(p.key); }}
                    >
                      <input
                        type="radio"
                        name="preferred_next_step"
                        value={p.label}
                        checked={pref === p.key}
                        readOnly
                      />
                      {p.label}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {state.errors && state.errors.length > 0 && !state.errors.some(e => e.field) && (
              <div className="ed-form-error" role="alert">
                <strong>Something went wrong.</strong>{' '}
                Please try again or email{' '}
                <a href={'mailto:' + FORWARD_EMAIL} className="ed-inlink">
                  {FORWARD_EMAIL}
                </a> directly.
              </div>
            )}

            <div className="ed-form-actions">
              <button type="submit" className="btn btn-primary" disabled={state.submitting}>
                {state.submitting ? 'Sending…' : 'Send it over'}
                {!state.submitting && <Icon name="arrow-right" size={16} className="arrow" />}
              </button>
              <span className="mono">No mailing list. No drip campaign. Just a reply.</span>
            </div>
          </form>

          <aside className="ed-aside">
            <span className="mono ed-aside-label">What happens next</span>
            <ol className="ed-steps">
              <li>
                <span className="mono">01</span>
                <div>
                  <h3 className="ed-step-t">You send a quick note</h3>
                  <p>Just enough so I know what you're dealing with. No long forms, promise.</p>
                </div>
              </li>
              <li>
                <span className="mono">02</span>
                <div>
                  <h3 className="ed-step-t">I write back within a day</h3>
                  <p>Personally. With whether I think I can help, and if not, who might be a better fit.</p>
                </div>
              </li>
              <li>
                <span className="mono">03</span>
                <div>
                  <h3 className="ed-step-t">We grab thirty minutes</h3>
                  <p>No deck, no sales pitch. If there's a fit, I'll write up a proposal. If not, you'll know.</p>
                </div>
              </li>
            </ol>

            <div className="ed-aside-mail">
              <span className="mono">Or just email me</span>
              <a href={'mailto:' + FORWARD_EMAIL} className="ed-mail">
                {FORWARD_EMAIL}
              </a>
              <p className="ed-aside-loc">
                Based in Minneapolis, MN.<br />
                Working with HR teams and small businesses across the U.S.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
