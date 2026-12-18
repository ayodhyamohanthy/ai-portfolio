import Image from 'next/image';
import Link from 'next/link';
import type {ReactNode} from 'react';
import Reveal from '../../../Reveal';
import {playbook} from './playbook';


const css = `
.skipwait-evidence figure.phone-shot{max-width:430px;justify-self:center;width:100%}
.sprint-strip{display:grid;grid-template-columns:repeat(5,1fr);gap:1px;background:#e3e3e6;border-bottom:1px solid #e3e3e6}
.sprint-strip article{background:#fff;padding:22px 20px;display:grid;gap:8px}
.sprint-strip b{font:500 10px 'IBM Plex Mono',ui-monospace,monospace;letter-spacing:.14em;color:#4f7a14}
.sprint-strip span{font-size:13px;line-height:1.45;color:#55555a}
.sprint-patterns{display:grid;gap:0;margin-top:8px;border-top:1px solid #e3e3e6}
.sprint-patterns article{border-bottom:1px solid #e3e3e6;padding:22px 0;display:grid;gap:10px}
.sprint-patterns b{font:500 10px 'IBM Plex Mono',ui-monospace,monospace;letter-spacing:.14em;color:#4f7a14}
.sprint-patterns p{max-width:70ch}
.sprint-patterns p.match,.sprint-patterns p.diverge{border-left:2px solid #e3e3e6;padding-left:14px}
.sprint-patterns p.match{border-left-color:#5f8c1f}
.sprint-patterns p.diverge{border-left-color:#c9c9cf}
.sprint-table,.sprint-playbook{border:1px solid #e3e3e6;border-radius:10px;overflow:hidden;margin-top:10px;background:#fff}
.sprint-table .head,.sprint-playbook .head{display:grid;background:#f2f2f4;border-bottom:1px solid #e3e3e6}
.sprint-table .head span,.sprint-playbook .head span{font:500 9.5px 'IBM Plex Mono',ui-monospace,monospace;letter-spacing:.14em;color:#5f5f66;padding:10px 14px}
.sprint-table .head,.sprint-table>div{grid-template-columns:150px 1fr 1.35fr}
.sprint-playbook .head,.sprint-playbook>div{grid-template-columns:1.25fr 1.1fr .8fr .8fr}
.sprint-table>div,.sprint-playbook>div{display:grid;border-bottom:1px solid #ececef;font-size:13.5px;line-height:1.5}
.sprint-table>div:last-child,.sprint-playbook>div:last-child{border-bottom:0}
.sprint-table>div>*,.sprint-playbook>div>*{padding:14px;border-right:1px solid #f0f0f2}
.sprint-table>div>*:last-child,.sprint-playbook>div>*:last-child{border-right:0}
.sprint-table b{font:500 10px 'IBM Plex Mono',ui-monospace,monospace;letter-spacing:.12em;color:#4f7a14;text-transform:uppercase}
.sprint-table span,.sprint-playbook span{color:#55555a}
.sprint-playbook>div>div{display:grid;gap:6px;align-content:start}
.sprint-playbook b{font:500 9.5px 'IBM Plex Mono',ui-monospace,monospace;letter-spacing:.12em;color:#4f7a14;text-transform:uppercase}
.sprint-playbook strong{font-size:13.5px;font-weight:600;color:#272727}
.sprint-playbook p{font-size:12.5px;line-height:1.45;color:#66666b}
.sprint-playbook a{font-size:11.5px;color:#272727;border-bottom:1px solid #5f8c1f}
.sprint-playbook .pending{color:#8a8a90;font-style:italic;font-size:12.5px}
@media(max-width:900px){
.sprint-strip{grid-template-columns:1fr 1fr}
.sprint-table .head{display:none}
.sprint-table>div{grid-template-columns:1fr;padding:14px 0}
.sprint-table>div>*{border-right:0;padding:4px 14px}
.sprint-playbook .head{display:none}
.sprint-playbook>div{grid-template-columns:1fr;padding:12px 0}
.sprint-playbook>div>*{border-right:0;padding:6px 14px}
}
@media(max-width:520px){.sprint-strip{grid-template-columns:1fr}}
@media(max-width:760px){.native-case-rail{min-height:auto;padding-bottom:26px}}

`;

export const metadata = {
  title: 'Skipwait, told as a GV design sprint | Ayodhya Mohanthy',
  description:
    'Skipwait mapped onto the five phases of the GV design sprint: map, sketch, decide, prototype, test. What actually happened, what was compressed, and the phase that has not run yet. Plus how the best product companies design from scratch, sourced, and where this product diverges.',
};

type Fact = {b: string; h?: string; p: ReactNode};

function Section({n, title, children}: {n: string; title: string; children: ReactNode}) {
  return (
    <section className="native-story-block text-block" data-rv>
      <div className="native-story-copy">
        <span>{n}</span>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Cards({items}: {items: Fact[]}) {
  return (
    <div className="agentic-facts">
      {items.map(it => (
        <article key={it.b}>
          <b>{it.b}</b>
          <span>
            {it.h ? <strong>{it.h}.</strong> : null} {it.p}
          </span>
        </article>
      ))}
    </div>
  );
}

function Ladder({items}: {items: Fact[]}) {
  return (
    <div className="autonomy-ladder">
      {items.map(it => (
        <article key={it.b}>
          <b>{it.b}</b>
          <div>
            <h3>{it.h}</h3>
            <p>{it.p}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

const phases = [
  {k: 'MAP', v: 'Real. Three days of messages, 23 to 25 October.'},
  {k: 'SKETCH', v: 'Compressed to nothing. No sketches on paper.'},
  {k: 'DECIDE', v: 'Real, and written down with dates.'},
  {k: 'PROTOTYPE', v: 'The product itself. No fa\u00e7ade.'},
  {k: 'TEST', v: 'Thin. No moderated session has run.'},
];

export default function SkipwaitSprintCase() {
  return (
    <main className="native-case-page">
      <style>{css}</style>
      <aside className="native-case-rail">
        <Link href="/">Ayodhya Mohanthy</Link>
        <div>
          <p>GV DESIGN SPRINT · FIVE PHASES · OWN PRODUCT · LIVE</p>
          <h1>Skipwait, as a sprint</h1>
          <span>
            The same product, told through the five phases of the GV design sprint, including the
            phase that never ran. Every screen is the live product. Nothing here is a workshop that
            did not happen.
          </span>
          <div>
            <i>PRODUCT DESIGN</i>
            <i>DESIGN SPRINT</i>
            <i>ONE PERSON</i>
          </div>
        </div>
        <nav>
          <a href="#story">Read the case ↓</a>
          <Link href="/work/skipwait">Agentic-first case ↗</Link>
          <Link href="/process/human-agent">The Checkable Loop ↗</Link>
          <a href="https://skipwait.me" target="_blank" rel="noopener noreferrer">
            skipwait.me ↗
          </a>
          <a
            href="https://github.com/ayodhyamohanthy/skipwaitmanus"
            target="_blank"
            rel="noopener noreferrer"
          >
            Public repo ↗
          </a>
        </nav>
      </aside>

      <article className="native-case-story" id="story">
        <header data-rv className="native-case-hero dense">
          <div>
            <p>THE FIVE-DAY SPRINT, RUN BY ONE PERSON OVER FOUR MONTHS</p>
            <h2>The sprint, without the week.</h2>
            <div className="native-impact-line">
              <span>Read this first</span>
              <b>
                This is not a five-day workshop. It is the five questions a GV sprint asks, answered
                alone between September and December 2026. Each phase below says what actually
                happened, where it was compressed, and which one has not run at all.
              </b>
            </div>
          </div>
          <Image
            src="/cases/skipwait/sprint/home-hero.png"
            alt="The live Skipwait landing page at 1440 pixels, headline reading Get referred by people who work at the company you want to join"
            width={1440}
            height={1000}
            priority
          />
        </header>

        <section className="sprint-strip" data-rv>
          {phases.map(p => (
            <article key={p.k}>
              <b>{p.k}</b>
              <span>{p.v}</span>
            </article>
          ))}
        </section>

        <Section n="01 · SET THE STAGE" title="The challenge was real. The team was one person.">
          <p>
            GV starts before Monday: the right challenge, the right team, and time and space to run
            the week. Skipwait had one of those three. The challenge was real. Referred candidates
            get read by a person inside the company; cold applications get screened by software. But
            referrals sit inside closed networks, so getting one means already knowing an employee.
          </p>
          <p>
            The team was me and the agents I build with. There was no war room, no five days blocked
            out, and nobody to interview on Monday afternoon. That gap shapes every phase after it,
            so it is stated here rather than smoothed over.
          </p>
          <Cards
            items={[
              {
                b: 'PRODUCT',
                p: (
                  <>
                    Live at{' '}
                    <a href="https://skipwait.me" target="_blank" rel="noopener noreferrer">
                      skipwait.me
                    </a>
                    , a mobile-first web app. Public repository, every screen traceable to a route.
                  </>
                ),
              },
              {
                b: 'THE GOAL',
                h: 'In his words',
                p: 'Make it a goto website for job referrals. That is the long-term goal the sprint would have written on Monday morning.',
              },
              {
                b: 'THE TEAM',
                p: 'One designer-founder, plus AI agents doing the build. No decider in the room, no customer on call, no researcher.',
              },
              {
                b: 'THE EVIDENCE RULE',
                p: 'Real screens, dated decisions, no invented numbers. Where a phase did not run, this page says so instead of describing one.',
              },
            ]}
          />
        </Section>

        <Section n="02 · MONDAY · MAP" title="Start at the end, then draw the one path that matters.">
          <p>
            <em>
              GV: “On Monday, you’ll map out the problem and pick an important place to
              focus.” And before that, “start at the end and agree to a long-term
              goal.”
            </em>
          </p>
          <p>
            The map is the journey, and it is the product’s actual main path: one search box,
            a company, its open roles, a request carrying the exact job link and three reasons, only
            verified employees of that company can see it, one of them accepts, and a private
            conversation opens. Identity stays hidden until that acceptance.
          </p>
          <Ladder
            items={[
              {
                b: '01',
                h: 'One search, not a mode picker',
                p: 'Company name, role, location or a pasted job link all land in the same box. The job URL is captured behind the scenes, because not everyone has a job ID.',
              },
              {
                b: '02',
                h: 'A company page, like a careers page',
                p: 'The company page carries its live roles and says plainly when a careers check returned nothing. It never invents an opening.',
              },
              {
                b: '03',
                h: 'A request, not an application',
                p: 'The job link, three reasons and a resume. The cost is shown before it is sent, and it is spent only when a verified employee can actually see it.',
              },
              {
                b: '04',
                h: 'Only the right employees',
                p: 'Referrers verify a work email for that company. A request never reaches a stranger with a different badge.',
              },
              {
                b: '05',
                h: 'They decide',
                p: 'Accept or pass, then a private conversation. Passing stays private, and no referral is guaranteed anywhere in the copy.',
              },
            ]}
          />
          <p>
            <em>
              How this phase really ran: the map is real and it shipped as the product’s main
              path, but it was not drawn in a day. It was argued out across 23 to 25 October, and it
              replaced an earlier version that started with a pasted job link. That version was
              killed on 18 November, in the founder’s words: not everyone has job IDs.
            </em>
          </p>
        </Section>

        <section className="skipwait-evidence" data-rv>
          <div>
            <p>FROM THE MAP · LIVE PRODUCT · 18 DEC 2026</p>
            <h2>The map, as it runs.</h2>
            <p>
              Captured from <a href="https://skipwait.me" target="_blank" rel="noopener noreferrer">skipwait.me</a>{' '}
              on 18 December 2026 at 1440. The directory showed 520 companies that day. The roles
              index filters by date, location, company, work mode, level and industry. The company
              page below is a real one, including its honest empty state.
            </p>
          </div>
          <figure>
            <Image
              src="/cases/skipwait/sprint/explore-1440.png"
              alt="Skipwait company directory with the request panel open"
              width={1440}
              height={1000}
            />
            <figcaption>
              <b>The directory.</b> One search box, 520 companies, filters by function. The request
              panel is the same one the map ends in.
            </figcaption>
          </figure>
          <figure>
            <Image
              src="/cases/skipwait/sprint/jobs-1440.png"
              alt="Skipwait roles index with filters and a live role open"
              width={1440}
              height={1600}
            />
            <figcaption>
              <b>The roles index.</b> Live postings with the company, location and posting date, and
              the only call to action is a referral request. There is no apply button.
            </figcaption>
          </figure>
        </section>

        <Section n="03 · TUESDAY · SKETCH" title="Seven directions. No sketches.">
          <p>
            <em>
              GV: “each person will sketch, following a four-step process that emphasizes
              critical thinking over artistry.”
            </em>
          </p>
          <p>
            There are no sketches. What exists is the set of directions that were actually
            considered, and the ones that were killed, each with the reason it was killed. That is
            the useful half of Tuesday and it is the half that survived.
          </p>
          <Ladder
            items={[
              {
                b: 'K1',
                h: 'A general introduction network',
                p: 'Sales intros, investor intros, any warm introduction. Killed: a generic intro platform has no desperate user. Job referrals have acute pain and a budget on the employer side. The trust machinery built here would serve the other intro types later, so the narrowing was a sequence, not a wall.',
              },
              {
                b: 'K2',
                h: 'Start with a pasted job link',
                p: 'The first version of the flow. Killed on 18 November: not everyone has a job ID, and a person looking for work thinks in companies, not links. Replaced by one box that accepts a company, a role, a place or a link.',
              },
              {
                b: 'K3',
                h: 'An apply button',
                p: 'Removed on 23 October, in his words: we don’t have a concept of apply job, we have only ask for referral. An apply button makes Skipwait a worse job board. The only action is the one the product can actually deliver.',
              },
              {
                b: 'K4',
                h: 'One founding slot per company',
                p: 'Written into outreach copy, then pulled before it went out on 18 December. The product lets any number of employees at a company verify, so the claim would have turned false the moment a second person signed up. It became one founding slot per company per function: first designer, first engineer, first PM.',
              },
              {
                b: 'K5',
                h: 'Pay employees for referrals',
                p: 'Killed on 18 December. A referral bonus breaks the line the whole product stands on, that nobody is paid to say yes, and paid referrals are what gets an employee into trouble with their own company. It also needed a payout path that does not exist.',
              },
              {
                b: 'K6',
                h: 'An artificial invite-only launch',
                p: 'Considered and rejected on 21 October in favour of honest scarcity: referrers join any company, seekers can ask any company, and each company shows its true state. The limit is real, so it does not have to be staged.',
              },
              {
                b: 'K7',
                h: 'Fixed-term passes and keep-warm extras',
                p: 'Priced, then not sold. A pass that expires is a promise that reads as a discount and behaves as a deadline. The product sells referrals, not urgency.',
              },
            ]}
          />
          <p>
            <em>
              How this phase really ran: no paper, no lightning demos, no four-step sketch. Each
              direction cost a message and a verdict, and the surviving ones were written into the
              repository as dated decisions. A GV team would have drawn six solutions in an
              afternoon. Here the same ground was covered over weeks, and the record is text rather
              than paper.
            </em>
          </p>
        </Section>

        <Section n="04 · WEDNESDAY · DECIDE" title="The calls that survived, and why each one did.">
          <p>
            <em>
              GV: “you’ll critique each solution, and decide which ones have the best
              chance of achieving your long-term goal. Then… weave them into a
              storyboard.”
            </em>
          </p>
          <Ladder
            items={[
              {
                b: 'D1',
                h: 'Trust and matching, not paid referrals',
                p: 'The story was re-pointed on 11 November: paid job referrals can clash with referral rules at large employers, so the product is positioned as a trust and matching product. The evidence was employer policy, not a survey. It also settled the copy: verified employees, their decision, no payment for a yes.',
              },
              {
                b: 'D2',
                h: 'Referral only, in the interface',
                p: 'One word, everywhere, decided on 24 October: referral, not ask, not credit, not application. Requested, accepted, submitted are the only stages, so the interface can never imply a completed referral.',
              },
              {
                b: 'D3',
                h: 'A verified work email is the trust primitive',
                p: 'The badge is not a profile claim. A referrer proves the company by receiving a code at that company’s domain, and the company page is built from verified people, not scraped posts.',
              },
              {
                b: 'D4',
                h: 'Identity stays hidden until a claim',
                p: 'A referrer sees the role, the job link and the reasons, never the name or the resume, until they accept. Protection is not a setting; it is the conversion mechanic.',
              },
              {
                b: 'D5',
                h: 'Founding belongs to the person, not the seat',
                p: 'Decided on 18 December. One founding referrer per company per function, and it lapses when they leave, because founding belongs to the person who took the risk early. Transferring it would mean answering which next person, every time someone resigns.',
              },
            ]}
          />
          <p>
            The storyboard is the route order that shipped: search, company, role, request, referrer
            inbox, accept, thread. It is not a drawing of the product. It is the product.
          </p>
          <p>
            <em>
              How this phase really ran: the decisions are real, dated and written down in the
              repository’s decision record. The deciding was not a room with dots and a
              decider. It was one person arguing with an agent until the reasoning held, which is
              slower and more honest than a vote.
            </em>
          </p>
        </Section>

        <Section n="05 · THURSDAY · PROTOTYPE" title="The prototype is the product.">
          <p>
            <em>
              GV: adopt a “fake it” philosophy. “A realistic façade is all
              you need to test with customers.”
            </em>
          </p>
          <p>
            Skipwait never had a façade. Every screen in this case is a live route: the
            directory, the company page, the roles index, the request, the referrer inbox. The
            product is a mobile-first web app with a real database, real verification and real
            payments, and the design contract lives in the repository as rules with reasons.
          </p>
          <p>
            The empty state is the honest part. On 18 December the Wipro page said no listed jobs
            were found in the latest careers-source check, offered a retry and a link to Wipro’s
            own careers page, and still let a person request a referral from a verified employee as
            they join. It does not fill a gap with a plausible opening.
          </p>
          <p>
            <em>
              How this phase really ran: this is the one phase stronger than the book, and it cost
              something. There was no cheap throwaway prototype to learn from before the real build,
              so every lesson arrived at production weight.
            </em>
          </p>
        </Section>

        <section className="skipwait-evidence" data-rv>
          <div>
            <p>FROM THE PROTOTYPE · LIVE PRODUCT · 1440 AND 390</p>
            <h2>What is actually running.</h2>
            <p>
              Four captures from <a href="https://skipwait.me" target="_blank" rel="noopener noreferrer">skipwait.me</a>,
              taken on 18 and 19 December 2026: the landing page at 1440 and at 390, a company page
              with its empty state, and the directory at phone width. No mockups, no composed frames.
              The landing page is the one re-captured after the hero fix, so it shows the neutral
              headline rather than a rotating company name.
            </p>
          </div>
          <figure>
            <Image
              src="/cases/skipwait/sprint/landing-full-1440.png"
              alt="The live Skipwait landing page at 1440 pixels, headline reading Get referred by people who work at the company you want to join"
              width={1440}
              height={2225}
            />
            <figcaption>
              <b>The landing page, re-captured on 19 December.</b> The headline reads the neutral
              text, the company logos are marked illustrative, and no wordmark rotates into the
              sentence while no sampled company has a verified referrer.
            </figcaption>
          </figure>
          <figure>
            <Image
              src="/cases/skipwait/sprint/wipro-1440.png"
              alt="A Skipwait company page showing an honest empty state for jobs at Wipro"
              width={1440}
              height={1315}
            />
            <figcaption>
              <b>The honest empty state.</b> A real company page on 18 December: no listed jobs from
              the latest careers check, a retry, and a referral path that still works.
            </figcaption>
          </figure>
          <figure className="phone-shot">
            <Image
              src="/cases/skipwait/sprint/landing-390.png"
              alt="The Skipwait landing page at 390 pixels wide, headline reading Get referred by people who work at the company you want to join"
              width={390}
              height={844}
            />
            <figcaption>
              <b>Phone, 390.</b> The same neutral headline at phone width, with the logos marked
              illustrative underneath.
            </figcaption>
          </figure>
          <figure className="phone-shot">
            <Image
              src="/cases/skipwait/sprint/explore-390.png"
              alt="The Skipwait company directory at 390 pixels wide"
              width={390}
              height={844}
            />
            <figcaption>
              <b>Phone, 390.</b> The directory at phone width, where most of this product will be
              used.
            </figcaption>
          </figure>
        </section>

        <Section n="06 · FRIDAY · TEST" title="Friday is the phase that has not happened.">
          <p>
            <em>
              GV: “you’ll interview customers and learn by watching them react to your
              prototype. This test makes the entire sprint worthwhile.”
            </em>
          </p>
          <p>
            No moderated session has run. The plan exists in the repository: five participants
            across seeker, referrer and admin roles, five core tasks, a SUS target of 70, and a
            probe list for empty states and error paths. Nobody was recruited, so the plan is a
            plan.
          </p>
          <Cards
            items={[
              {
                b: 'WHAT EXISTS',
                h: 'Automated coverage',
                p: '276 automated tests at the September QA audit, end-to-end journeys in CI, and live QA captures at 1280 and 390 on every release. That proves the flows run. It does not prove a stranger understands them.',
              },
              {
                b: 'WHAT EXISTS',
                h: 'The supply test',
                p: 'Twenty-one direct messages to employees at seven companies went out in one night, one founding invite per company per function, and no replies by the following morning. That is outreach, not usability, and it is labelled as outreach.',
              },
              {
                b: 'WHAT IS MISSING',
                h: 'A watched human',
                p: 'No one outside the build has been observed requesting a referral or reviewing one. The first real user session is still ahead, which makes this the weakest phase in the case.',
              },
              {
                b: 'WHAT IS NOT CLAIMED',
                h: 'Numbers',
                p: 'No conversion, retention or usage figures are claimed here. When the instrumentation earns them, they get published. Until then the honest answer to what testing showed is: not much yet.',
              },
            ]}
          />
          <p>
            <em>
              How this phase really ran: it did not. A GV sprint would have had five customers in a
              room on Friday and a decision on Monday. Four months in, the interface has still never
              been watched by a stranger, and the supply side is the constraint the evidence actually
              points at.
            </em>
          </p>
        </Section>

        <Section n="07 · THE WIDER PRACTICE" title="How the best product companies design from scratch, and where this diverges.">
          <p>
            Eight patterns, each taken from a company’s own published words rather than from
            memory, and each set against what this product did. Where Skipwait did not do the thing,
            it says so.
          </p>
          <div className="sprint-patterns">
            <article>
              <b>GV · THE SPRINT ITSELF</b>
              <p>
                Five phases, and a target picked on Monday: “an ambitious but manageable piece
                of the problem that you can solve in one week.”{' '}
                <a href="https://www.gv.com/sprint/" target="_blank" rel="noopener noreferrer">
                  gv.com/sprint
                </a>
              </p>
              <p className="match">
                <strong>Matches:</strong> the long-term goal and the target exist. The target was one
                company, one role, one request, one verified employee deciding.
              </p>
              <p className="diverge">
                <strong>Diverges:</strong> no team, no week, no decider in the room. The target was
                held in one head for four months instead of being pinned to a wall for five days.
              </p>
            </article>
            <article>
              <b>SEQUOIA · STORY BEFORE FEATURES</b>
              <p>
                “Diagnose with data, treat with design, but understand through story,”
                and three foundational stories of transformation: for the customer, the product and
                the culture.{' '}
                <a
                  href="https://sequoiacap.com/article/seven-questions-with-james-buckhouse"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  sequoiacap.com
                </a>
              </p>
              <p className="match">
                <strong>Matches:</strong> the story is the spine. Identity hidden until a claim,
                nobody paid to say yes, the referrer decides. Every screen argues that story.
              </p>
              <p className="diverge">
                <strong>Diverges:</strong> Sequoia’s method asks founders to write the customer’s arc of transformation. Here that arc is inferred from lived experience and public labour data, and it is still a hypothesis rather than something a customer confirmed.
              </p>
            </article>
            <article>
              <b>SEQUOIA · A STORY-READY PRODUCT, NOT A BARE MVP</b>
              <p>
                “It gets worse for startups launching MVPs instead of an SRP”: people who
                had a bad first experience rarely come back.{' '}
                <a
                  href="https://sequoiacap.com/article/story-driven-design"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Story Driven Design
                </a>
              </p>
              <p className="match">
                <strong>Matches:</strong> the trust boundary was designed before growth: verification,
                hidden identity, honest empty states, cost shown before sending.
              </p>
              <p className="diverge">
                <strong>Diverges:</strong> it still shipped MVP-shaped. The first story was written
                after the build rather than before it, which is the exact order Sequoia warns about.
              </p>
            </article>
            <article>
              <b>Y COMBINATOR · TALK TO USERS FIRST</b>
              <p>
                Six questions, and a warning that users surface good problems but propose bad
                solutions: Airbnb guests asked for host phone numbers when the real problem was
                trust.{' '}
                <a
                  href="https://www.startupschool.org/curriculum/how-to-talk-to-users"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Startup School
                </a>
              </p>
              <p className="match">
                <strong>Matches:</strong> the trust reading is the same insight. Seekers do not want a
                faster form, they want to be seen by a person inside.
              </p>
              <p className="diverge">
                <strong>Diverges, and this is the biggest gap in the case:</strong> no interviews
                were run. The nearest equivalent was reading public referral demand and the
                founder’s own network. That is a hypothesis with a story attached, not evidence.
              </p>
            </article>
            <article>
              <b>Y COMBINATOR · DO THINGS THAT DO NOT SCALE</b>
              <p>
                “The most common unscalable thing founders have to do at the start is to
                recruit users manually.”{' '}
                <a href="https://paulgraham.com/ds.html" target="_blank" rel="noopener noreferrer">
                  Do Things that Don’t Scale
                </a>
              </p>
              <p className="match">
                <strong>Matches:</strong> supply is recruited by hand, one message at a time, and the
                founding referrer is held by hand because the product has no flag for it yet.
              </p>
              <p className="diverge">
                <strong>Diverges:</strong> nothing. This is the one pattern the product follows
                without compromise, and it is also the one that shows the constraint is supply, not
                interface.
              </p>
            </article>
            <article>
              <b>LINEAR · SOLVE THE PROBLEM, NOT THE FEATURE</b>
              <p>
                “Users will project their needs from the context or product they currently see,
                not the product that you’re trying to build.” And on vision against
                feedback: too reactive a product becomes a Frankenstein.{' '}
                <a
                  href="https://linear.app/method/build-with-users"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linear.app/method
                </a>
              </p>
              <p className="match">
                <strong>Matches:</strong> the discipline of removing things. Apply went, bulk asks
                went, urgency clocks went, per-referrer public metrics went.
              </p>
              <p className="diverge">
                <strong>Diverges:</strong> Linear can balance vision against feedback because it has
                a feedback loop. This product does not have one yet, so the vision has been balanced
                against nothing.
              </p>
            </article>
            <article>
              <b>STRIPE AND FIGMA · CRAFT IS THE PRODUCT</b>
              <p>
                Stripe’s account of building an interactive globe is a design essay about
                distortion and trade-offs, not a feature launch.{' '}
                <a href="https://stripe.com/blog/globe" target="_blank" rel="noopener noreferrer">
                  stripe.com/blog/globe
                </a>
                . Figma describes moving early-stage work into a whiteboard precisely so teams stop
                polishing ideas that are still illustrative.{' '}
                <a
                  href="https://www.figma.com/blog/inside-figma-building-a-more-collaborative-design-process/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  figma.com/blog
                </a>
              </p>
              <p className="match">
                <strong>Matches:</strong> a written design contract with a reason attached to every
                rule: one primary action per screen, the trust colour only on verified marks, mono
                numerals for anything counted, day-level clocks only, no urgency.
              </p>
              <p className="diverge">
                <strong>Diverges:</strong> no craft time set aside and no second pair of eyes. The
                rules exist because they were written down, not because a team enforced them.
              </p>
            </article>
            <article>
              <b>APPLE AND GOOGLE · PUBLISHED GUIDANCE</b>
              <p>
                Both publish their guidance openly:{' '}
                <a
                  href="https://developer.apple.com/design/human-interface-guidelines"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apple’s Human Interface Guidelines
                </a>{' '}
                and{' '}
                <a href="https://m3.material.io/" target="_blank" rel="noopener noreferrer">
                  Material Design 3
                </a>
                .
              </p>
              <p className="diverge">
                <strong>Diverges:</strong> Skipwait does not adopt either platform’s rules. It
                wrote its own contract in the repository. The borrowed idea is that a product needs a
                written contract at all, not the contract itself.
              </p>
            </article>
          </div>
        </Section>

        <Section n="08 · WHY THIS WORKS" title="These firms do not predict. They remove failure modes early and cheaply.">
          <p>
            Sequoia and Y Combinator do not raise a company’s odds by being right about the
            future. They raise them by naming the ways startups usually die and forcing the cheap
            check early: talk to users before you build, launch before you feel ready, recruit the
            first users by hand, make the story legible before you scale it. None of that is
            prediction. All of it is sequencing.
          </p>
          <p>
            A design process works the same way, and this is the argument of the case. Each phase
            exists to kill one specific failure while it is still cheap to kill. A phase that has not
            run is a failure mode that is still live, which is why Friday is labelled rather than
            dressed up.
          </p>
          <div className="sprint-table">
            <div className="head">
              <span>PHASE</span>
              <span>THE FAILURE IT REMOVES</span>
              <span>WHAT SKIPWAIT ACTUALLY PRODUCED</span>
            </div>
            <div>
              <b>Map</b>
              <span>Building the wrong thing for the wrong person.</span>
              <span>
                The journey as the product’s main path, and the death of the job-link-first
                version on 18 November.
              </span>
            </div>
            <div>
              <b>Sketch</b>
              <span>Falling in love with the first idea.</span>
              <span>
                Seven directions, five killed with reasons recorded, from a general intro network to
                paid referrals.
              </span>
            </div>
            <div>
              <b>Decide</b>
              <span>Shipping a promise that is not true.</span>
              <span>
                The founding referrer moved from one per company to one per company per function
                before any copy went out.
              </span>
            </div>
            <div>
              <b>Prototype</b>
              <span>Spending big before learning anything.</span>
              <span>
                A live product with a real trust boundary. The cost: no throwaway prototype, so every
                lesson arrived at production weight.
              </span>
            </div>
            <div>
              <b>Test</b>
              <span>Believing your own story.</span>
              <span>
                Not run. The failure mode is still open, and the case says so instead of borrowing
                confidence from the phases that did run.
              </span>
            </div>
          </div>
          <p>
            <em>
              No process is 100%. The claim here is narrower and checkable: the known failure modes
              each have a gate, the gates that were passed left an artifact behind, and the gate that
              was not passed is visible. That is the same mechanism, not a guarantee.
            </em>
          </p>
        </Section>

        <Section n="09 · THE PLAYBOOK, RUN AGAINST THIS PRODUCT" title="A record of what changed, not a promise.">
          <p>
            These are the rules from the firms above, run against the live product on 19 December
            2026. Three failed. Two already held. One defect the audit found is closed, and its row
            carries the commit and the live response that prove it. The failing rows say plainly
            that nothing changed, because there was nothing there to change yet.
          </p>
          <div className="sprint-playbook">
            <div className="head">
              <span>RULE</span>
              <span>BEFORE</span>
              <span>WHAT CHANGED</span>
              <span>PROOF</span>
            </div>
            {playbook.map(r => (
              <div key={r.rule}>
                <div>
                  <b>{r.firm}</b>
                  <strong>{r.rule}</strong>
                  {r.words ? <p>“{r.words}”</p> : null}
                  {r.source ? (
                    <a href={r.source} target="_blank" rel="noopener noreferrer">
                      {r.sourceLabel} ↗
                    </a>
                  ) : null}
                </div>
                <span>{r.before}</span>
                <span className={r.open ? 'pending' : undefined}>{r.changed}</span>
                <span>{r.proof}</span>
              </div>
            ))}
          </div>
          <p>
            Still open, and not counted as progress: no conversation with a seeker or a referrer has
            been recorded, supply is still one person sending messages by hand, and nothing beyond
            the feedback inbox is measured. Those are the three this audit failed.
          </p>
        </Section>

        <Section n="10 · WHAT THE FIVE DAYS HIDE" title="What a week would have caught that four months did not.">
          <p>
            A real sprint is not better because it is fast. It is better because it puts a stranger in
            front of the thing in week one, and because the person who can say no is in the room when
            the decisions are made. This product had neither, and the case is more useful for saying
            that than for hiding it.
          </p>
          <p>
            What the four months bought instead: a live product with a real trust boundary, a
            decision record with dates, an honest empty state, and a supply problem that is now
            visible because the outreach was run rather than imagined. What it cost: the first
            observed user session is still ahead of it.
          </p>
        </Section>

        <footer className="native-case-source">
          <Reveal />
          <p>
            First-party case. Screens captured from skipwait.me on 18 December 2026. Decisions cited
            from the public repository’s decision record. Company practices quoted from their
            own published pages, linked above. No usage metrics are claimed.
          </p>
          <Link href="/work/skipwait">The agentic-first case ↗</Link>
          <Link href="/agentic-work">All agentic and AI-native work ↗</Link>
        </footer>
      </article>
    </main>
  );
}
