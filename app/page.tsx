import Link from "next/link";

const steps = [
  { num: "01", title: "Pick a category", text: "Choose the topic you want to be tested on." },
  { num: "02", title: "Answer fast", text: "Each question runs against the clock." },
  { num: "03", title: "See your score", text: "Find out what you know, then go again." },
];

const tickerItems = Array.from({ length: 12 }, (_, i) =>
  i % 2 === 0 ? "</> CODED Trivia" : "</> Test what you know",
);

export default function Home() {
  return (
    <>
      <nav className="ce-nav" aria-label="Main">
        <Link className="ce-nav__brand" href="/">
          CODED<span>.</span>
        </Link>
        <ul className="ce-nav__links">
          <li>
            <a href="#how-it-works">How it works</a>
          </li>
        </ul>
        <a className="ce-btn ce-btn--primary" href="#">
          Start playing
        </a>
      </nav>

      <main className="flex-1">
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <span className="ce-eyebrow">Trivia</span>
          <h1 className="display-xl mt-4 max-w-[14ch]">Test what you know.</h1>
          <p className="lead mt-6 max-w-[60ch] text-text-muted">
            Quick rounds of questions across topics you care about. Answer, score, and come back
            for more.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a className="ce-btn ce-btn--primary" href="#">
              Start playing <span className="ce-arrow" aria-hidden="true">→→</span>
            </a>
            <a className="ce-btn ce-btn--secondary" href="#how-it-works">
              How it works
            </a>
          </div>
        </section>

        <div className="ce-ticker" aria-hidden="true">
          <div className="ce-ticker__track">
            {tickerItems.map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>

        <section id="how-it-works" className="bg-surface-alt">
          <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
            <span className="ce-eyebrow">How it works</span>
            <h2 className="h2 mt-3">Three steps to play.</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {steps.map((step) => (
                <div key={step.num} className="ce-step"
                  style={{ background: "var(--surface-raised)", boxShadow: "var(--shadow-card)" }}
                >
                  <span className="ce-step__num">{step.num}</span>
                  <h3 className="ce-step__title">{step.title}</h3>
                  <p className="ce-step__text">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ce-inverse">
          <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
            <h2 className="h2 max-w-[20ch]">Ready for the first round?</h2>
            <div className="mt-8">
              <a className="ce-btn ce-btn--primary" href="#">
                Start playing <span className="ce-arrow" aria-hidden="true">→→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink-900 text-sand-50">
        <div className="mx-auto max-w-[1200px] px-6 py-8 small">CODED Trivia</div>
      </footer>
    </>
  );
}
