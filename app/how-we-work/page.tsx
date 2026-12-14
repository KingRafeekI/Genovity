import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

export const metadata = pageMetadata({
  title: "How we work",
  description: "How a Genovity engagement runs: discovery, a written scope, team setup, two-week delivery cycles, acceptance and handover — and the three ways we can be engaged.",
  path: "/how-we-work/",
});

const phases = [
  {
    n: "01",
    title: "A discovery call",
    body: "Thirty minutes with the people who own the problem, not a sales script. We ask what the system does today, who uses it, what breaks, and what a good outcome looks like.",
    gives: "A short written summary of what we understood, sent within two working days.",
  },
  {
    n: "02",
    title: "A written scope",
    body: "Before any code: the work broken into deliverables, the assumptions we are making, what is explicitly out of scope, and the decisions we need from you.",
    gives: "A scope document you can circulate internally and hold us to.",
  },
  {
    n: "03",
    title: "Team and access",
    body: "We name the people who will do the work and their roles, agree working hours against your time zone, and set up repositories, environments and access.",
    gives: "Named engineers, a channel for daily contact, and an agreed escalation path.",
  },
  {
    n: "04",
    title: "Delivery in two-week cycles",
    body: "Work is planned in two-week cycles and reviewed at the end of each one against the scope. You see progress in a working environment, not in a status report.",
    gives: "A demo every cycle, a short written note of what moved and what did not.",
  },
  {
    n: "05",
    title: "Testing and acceptance",
    body: "Each deliverable is tested against agreed acceptance criteria before it is called done. Defects found in acceptance are fixed as part of the same work.",
    gives: "Test evidence and a written acceptance record per deliverable.",
  },
  {
    n: "06",
    title: "Handover and support",
    body: "Documentation, a walkthrough for your team, and a support arrangement if you want one — including remote and on-site support where the work needs it.",
    gives: "Handover documentation, a recorded walkthrough, and a support window you choose.",
  },
];

const models = [
  {
    title: "A dedicated team",
    best: "Best for work that keeps going: a product to build and then keep building.",
    points: [
      "Engineers assigned to you, working only on your work",
      "You set priorities; we plan and deliver in two-week cycles",
      "Scales up or down with written notice agreed up front",
    ],
  },
  {
    title: "A fixed-scope project",
    best: "Best for a defined outcome with a clear finish line.",
    points: [
      "Scope, deliverables and acceptance criteria written before work starts",
      "Changes are agreed in writing before they enter the work",
      "One delivery date held against the agreed scope",
    ],
  },
  {
    title: "Support and implementation",
    best: "Best for systems already running that need hands on them.",
    points: [
      "Remote or on-site application support and implementation",
      "Agreed response windows and an escalation path",
      "Monthly written record of what was handled and what remains open",
    ],
  },
];

const asks = [
  "A named owner on your side who can make decisions",
  "Access to the environments, repositories and systems the work touches",
  "Written confirmation when a decision changes the scope",
  "A channel where questions get answered within a working day",
];

export default function HowWeWorkPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">HOW WE WORK</p>
          <h1>What working with Genovity actually looks like.</h1>
          <p>No two engagements are identical, but the way we run one is the same: understand the problem, write the scope down, name the people, deliver in visible cycles, and hand over work your team can own.</p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <p className="eyebrow">THE RUN</p>
          <h2>Six steps, from first call to handover.</h2>
          <div className="how-steps">
            {phases.map((phase) => (
              <article className="how-step" key={phase.n}>
                <span className="how-step-n" aria-hidden="true">{phase.n}</span>
                <div>
                  <h3>{phase.title}</h3>
                  <p>{phase.body}</p>
                  <p className="how-step-gives"><strong>What you get:</strong> {phase.gives}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <p className="eyebrow">ENGAGEMENT MODELS</p>
          <h2>Three ways to engage us.</h2>
          <p className="how-models-intro">We agree the model in the scope document, and we change it only in writing. Commercial terms are discussed directly with you rather than published here.</p>
          <div className="how-models">
            {models.map((model) => (
              <article className="how-model" key={model.title}>
                <h3>{model.title}</h3>
                <p className="how-model-best">{model.best}</p>
                <ul>
                  {model.points.map((point) => <li key={point}><Check size={16} aria-hidden="true" />{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <p className="eyebrow">WHAT WE ASK FROM YOU</p>
          <h2>The parts that depend on your side.</h2>
          <ul className="how-asks">
            {asks.map((ask) => <li key={ask}><Check size={16} aria-hidden="true" />{ask}</li>)}
          </ul>
          <Link className="button button-primary" href="/contact/">Talk to us about a piece of work <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
