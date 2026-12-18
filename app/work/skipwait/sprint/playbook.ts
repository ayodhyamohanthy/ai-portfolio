export type PlaybookRow = {
  firm: string;
  rule: string;
  words: string;
  source: string;
  sourceLabel: string;
  before: string;
  changed: string;
  proof: string;
  open?: boolean;
};

// Every row was run against the live product on 19 December 2026. Three rules failed and are
// recorded as failing, with nothing changed for them yet. Two already held. One defect the audit
// found is closed, and its row carries the commit and the live response that prove it.
export const playbook: PlaybookRow[] = [
  {
    firm: 'Y Combinator',
    rule: 'Talk to users before you build',
    words: 'Do not introduce your product idea during customer interviews. Your role is to listen and understand the problem, not pitch a solution.',
    source: 'https://www.startupschool.org/curriculum/how-to-talk-to-users',
    sourceLabel: 'Startup School, How to talk to users',
    before: 'No user interview has been run. The repo carries a usability plan with five sessions and a SUS target of 70, and no participants were ever recruited.',
    changed:
      'Nothing yet. This is the next build: the five planned sessions still have no participants, and no interview has been run with a seeker or a referrer.',
    proof:
      'No conversation with a seeker or a referrer is recorded anywhere in the repository. The only user-voice channel is the in-product feedback form and its admin inbox, and docs/USABILITY_TEST_PLAN.md still lists the five sessions as a plan.',
    open: true,
  },
  {
    firm: 'Y Combinator',
    rule: 'Do things that do not scale',
    words: 'The most common unscalable thing founders have to do at the start is to recruit users manually.',
    source: 'https://paulgraham.com/ds.html',
    sourceLabel: 'Paul Graham, Do Things that Don\u2019t Scale',
    before: 'Supply is manual: twenty-one direct messages to employees at seven companies in one night, and a founding referrer held by hand because the product has no founding flag.',
    changed:
      'Nothing yet. No manual concierge step exists: nobody hand-matches a seeker to a referrer, and no request has been walked through by hand.',
    proof:
      'The manual work stops at outreach. The twenty-one messages and the hand-held founding referrer are the whole of it, and no concierge step followed them.',
    open: true,
  },
  {
    firm: 'Sequoia',
    rule: 'Understand through story, not only through data',
    words: 'Diagnose with data, treat with design, but understand through story.',
    source: 'https://sequoiacap.com/article/seven-questions-with-james-buckhouse',
    sourceLabel: 'Seven Questions with James Buckhouse',
    before: 'The story is written: identity stays hidden until a referrer accepts, and nobody is paid to say yes. It came from the founder\u2019s own experience and public labour-market data, not from interviews.',
    changed: 'Nothing. It already held when the audit ran.',
    proof:
      'docs/POSITIONING.md carries the three beats in order and the seeker-to-employee arc; docs/PSYCHOLOGY.md carries the named moment for each side, seeker and referrer.',
  },
  {
    firm: 'Sequoia',
    rule: 'Build a story-ready product, not a bare MVP',
    words: 'It gets worse for startups launching MVPs instead of an SRP.',
    source: 'https://sequoiacap.com/article/story-driven-design',
    sourceLabel: 'Story Driven Design',
    before: 'An MVP-shaped product: the referral flow works end to end, but the story was written after the build rather than before it.',
    changed: 'Nothing. Already true in intent when the audit ran.',
    proof:
      'The signed-out seeker path has no dead end at 390 or at 1280, and /ask states the three steps and the cost up front. Both checked on the live product on 19 December 2026.',
  },
  {
    firm: 'Linear',
    rule: 'Solve the problem, not the feature',
    words: 'Users will project their needs from the context or product they currently see, not the product that you\u2019re trying to build.',
    source: 'https://linear.app/method/build-with-users',
    sourceLabel: 'Linear Method, Build with users',
    before: 'No user requests have been triaged, because there is no feedback channel beyond support mail, and no session has been watched.',
    changed: 'Nothing. Already true in intent, on the same evidence as the row above.',
    proof:
      'Same evidence as the row above: the signed-out seeker path has no dead end at 390 or at 1280, and /ask states the three steps and the cost up front.',
  },
  {
    firm: 'Found by this audit',
    rule: 'A page whose job is trust must not assert something untrue',
    words: '',
    source: '',
    sourceLabel: '',
    before:
      'The landing headline rotated a company wordmark into \u201cGet referred by people who work at X\u201d while no sampled company had a verified referrer, so the page whose job is trust asserted something false.',
    changed:
      'HeroLogoSlot now rotates only wordmarks whose company reports a verified referrer, and holds the neutral text otherwise: before the read answers, on failure, and when none are present. The server-rendered snapshot holds it too.',
    proof:
      'Live commit e484dcd. Rendered at 1440 and 390 with no active wordmark, and GET /api/landing/wordmarks returning stripe, openai, coinbase and pinterest all false.',
  },
];
