import { Fragment } from "react";
import Link from "next/link";
import Effects from "../components/Effects";
import TrialCard from "../components/TrialCard";
import WaitlistForm from "../components/WaitlistForm";
import ShowroomSection from "../components/showroom/ShowroomSection";
import CollageSection from "../components/collage/CollageSection";
import GallerySection from "../components/gallery/GallerySection";
import UserAuthNav from "../components/UserAuthNav";
import LiveTicker from "../components/LiveTicker";

const HEADLINE = ["Try", "the", "job", "before", "you", "choose", "the", "career."];

// Sets the delay for a scroll reveal or a load animation.
const d = (ms: number) => ({ "--d": ms + "ms" }) as React.CSSProperties;

const LAUNCH_FIELDS = [
  {
    name: "Finance",
    task: "Find the billing mistake in a supplier invoice, then reconcile a small budget.",
    link: "/trial/finance-reconcile-invoice"
  },
  {
    name: "Marketing",
    task: "Read a product brief and write the first campaign idea for a real audience.",
    link: "/trial/marketing-budget-reallocation"
  },
  {
    name: "Coding",
    task: "Fix a bug in a small program and explain what was wrong.",
    link: "/trial/coding-checkout-bug"
  },
];

const NEXT_FIELDS = [
  "Auditing",
  "Operations",
  "HR",
  "Data analysis",
  "Design",
  "Customer support",
];

const FAQ = [
  {
    q: "Who is Tryday for?",
    a: "Students who haven't picked a direction, and people who have lost interest in their current kind of work and want to test a new one before they switch.",
  },
  {
    q: "Is it really free?",
    a: "Your first trial is free, so you can see whether it is useful. After that, each trial is a small one-time payment. The point of the payment is that the tasks are built carefully, and people tend to take them seriously when they have paid.",
  },
  {
    q: "Are the company tasks real?",
    a: "They are based on problems companies are actually working on. Before anything is shown to you, the company removes names, real figures and anything private, and keeps the structure and difficulty.",
  },
  {
    q: "Who owns my solution to a company task?",
    a: "Each task will state this clearly before you start. Our aim is that you keep ownership of your work, and that the best solutions earn a reward or a direct introduction to the company.",
  },
  {
    q: "Can a few hours of work show me what a job is really like?",
    a: "No. A trial is a taste, not the whole meal. It shows whether you enjoy the actual work. It can't show office politics or slow weeks, which is why each field includes short talks with people who do the job every day.",
  },
];

export default function Home() {
  return (
    <>
      <Effects />

      {/* Living background: grid, warm ambient glows, and a light that follows the cursor */}
      <div className="bg-fx" aria-hidden="true">
        <span className="bg-grid" />
        <span className="ambient ambient-a" />
        <span className="ambient ambient-b" />
        <span className="ambient ambient-c" />
        <span className="bg-spot" />
      </div>

      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="nav">
        <div className="wrap nav-inner">
          <a className="logo" href="#top" aria-label="Tryday home">
            <span className="logo-mark" aria-hidden="true">
              T
            </span>
            Tryday
          </a>
          <nav aria-label="Main" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a href="#how">How it works</a>
            <a href="#fields">Fields</a>
            <a href="#companies">For companies</a>
            <a href="/partners" style={{ background: '#2dd4bf', color: '#000', padding: '0.5rem 1rem', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.85rem' }}>Partner Portal</a>
            <UserAuthNav />
          </nav>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1>
                {HEADLINE.map((w, i) => (
                  <Fragment key={i}>
                    <span className="word" style={{ "--i": i } as React.CSSProperties}>
                      {w}
                    </span>{" "}
                  </Fragment>
                ))}
              </h1>
              <p className="lede rise" style={d(650)}>
                Do a short, real work task in finance, marketing or coding.
                Tell us how it felt. Get a report on which kind of work fits
                you, then take on real tasks from real companies.
              </p>
              <div className="hero-actions rise" style={d(780)}>
                <a className="btn btn-primary magnetic" href="#join">
                  Get your first trial free
                </a>
                <a className="btn btn-quiet magnetic" href="#how">
                  See how a trial works
                </a>
              </div>
              <p className="hero-note rise" style={d(900)}>
                Made for students and for people changing careers. No degree or
                experience needed.
              </p>
            </div>
            <div className="tilt" data-tilt>
              <TrialCard />
            </div>
          </div>
        </section>

        {/* Two stages */}
        <section className="section" aria-labelledby="stages-title">
          <div className="wrap">
            <h2 id="stages-title" className="section-title" data-reveal>
              First find your field. Then prove you&apos;re good at it.
            </h2>
            <div className="stages">
              <div className="stage stage-explore glow-card" data-reveal style={d(80)}>
                <h3>Explore with trials</h3>
                <p>
                  Short tasks that feel like a real day in the job. You don&apos;t
                  need to know anything first. At the end you see what you
                  enjoyed, what drained you, and which fields to try next.
                </p>
                <p className="stage-for">For: students and career switchers</p>
              </div>
              <div className="stage stage-prove glow-card" data-reveal style={d(180)}>
                <h3>Prove it on real company tasks</h3>
                <p>
                  Once you know your field, solve problems that companies are
                  genuinely stuck on. Strong work becomes proof of skill that
                  doesn&apos;t depend on your degree, your city or who you
                  know.
                </p>
                <p className="stage-for">
                  For: people who have picked a field
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="section section-tint" aria-labelledby="how-title">
          <div className="wrap">
            <h2 id="how-title" className="section-title" data-reveal>
              How a trial works
            </h2>
            <ol className="steps">
              <li data-reveal style={d(0)}>
                <h3>Do a real task</h3>
                <p>
                  You get the same kind of problem a new hire would get in the
                  first month. Work at your own pace, any time of day.
                </p>
              </li>
              <li data-reveal style={d(120)}>
                <h3>Say how it felt</h3>
                <p>
                  A few honest questions: did time pass quickly, were you
                  curious, did you dread the next step? This is the part that
                  tells you the most.
                </p>
              </li>
              <li data-reveal style={d(240)}>
                <h3>Get your fit report</h3>
                <p>
                  After a few trials, you see which kinds of work suit you, such
                  as structured analysis or open-ended creative work, and which
                  fields to try next.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* Fields */}
        <section id="fields" className="section" aria-labelledby="fields-title">
          <div className="wrap">
            <h2 id="fields-title" className="section-title" data-reveal>
              Three fields at launch, more on the way
            </h2>
            <div className="fields">
              <ul className="field-list">
                {LAUNCH_FIELDS.map((f, i) => (
                  <li key={f.name} className="glow-card" data-reveal style={d(i * 100)}>
                    <Link href={f.link} style={{ textDecoration: 'none', color: 'inherit' }}>
                      <h3>{f.name}</h3>
                      <p>{f.task}</p>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="field-next" data-reveal style={d(150)}>
                <h3>Coming next</h3>
                <ul>
                  {NEXT_FIELDS.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
                <p>
                  Tell us which one you want most when you join the waitlist.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Walk-In Showroom */}
        <ShowroomSection />

        {/* Paper Cut-Out Collage */}
        <CollageSection />

        {/* Draggable 3D Gallery */}
        <GallerySection />

        {/* Companies */}
        <section
          id="companies"
          className="section section-dark"
          aria-labelledby="co-title"
        >
          <div className="wrap companies">
            <div data-reveal>
              <h2 id="co-title" className="section-title">
                Got a problem your team is stuck on?
              </h2>
              <p className="lede lede-light">
                Share it with us. We turn it into a trial with the names and
                numbers changed, and people from anywhere can attempt it. You see
                how many different minds approach it, and you can meet the
                strongest ones.
              </p>
            </div>
            <ul className="company-points">
              <li data-reveal style={d(0)}>
                <h3>Your data stays private</h3>
                <p>
                  Tasks are rewritten with fake figures and no company names
                  before anyone sees them.
                </p>
              </li>
              <li data-reveal style={d(120)}>
                <h3>Hire on proof, not resumes</h3>
                <p>
                  See actual work from candidates before you spend time on
                  interviews.
                </p>
              </li>
              <li data-reveal style={d(240)}>
                <h3>Start small</h3>
                <p>
                  One task is enough to try it. Early partners help shape how
                  the platform works.
                </p>
              </li>
            </ul>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              <a className="btn btn-outline magnetic" href="/employers/new">
                Post a Company Trial →
              </a>
              <a className="btn btn-primary magnetic" href="/partners">
                Join Partner Pilot (Free)
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" aria-labelledby="faq-title">
          <div className="wrap faq-wrap">
            <h2 id="faq-title" className="section-title" data-reveal>
              Questions people ask
            </h2>
            <div className="faq" data-reveal style={d(100)}>
              {FAQ.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Waitlist */}
        <section id="join" className="section section-join" aria-labelledby="join-title">
          <div className="wrap join">
            <div data-reveal>
              <h2 id="join-title" className="section-title">
                Get your first trial free
              </h2>
              <p className="lede">
                Join the waitlist and we&apos;ll email you when the first
                trials open. We&apos;ll only write when there is something for
                you to try.
              </p>
            </div>
            <div data-reveal style={d(150)}>
              <WaitlistForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span className="logo">
            <span className="logo-mark" aria-hidden="true">
              T
            </span>
            Tryday
          </span>
          <p>Work you can try before you commit to it.</p>
        </div>
      </footer>

      <LiveTicker />
    </>
  );
}