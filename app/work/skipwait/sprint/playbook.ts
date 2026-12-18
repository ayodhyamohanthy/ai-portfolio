export type PlaybookRow = {
  firm: string;
  rule: string;
  words: string;
  source: string;
  sourceLabel: string;
  before: string;
  changed: string;
  proof: string;
};

// The "changed" and "proof" cells are deliberately empty: the audit that runs each rule
// against the live product has not reported yet. Nothing here is written as a promise.
export const playbook: PlaybookRow[] = [
  {
    firm: 'Y Combinator',
    rule: 'Talk to users before you build',
    words: 'Do not introduce your product idea during customer interviews. Your role is to listen and understand the problem, not pitch a solution.',
    source: 'https://www.startupschool.org/curriculum/how-to-talk-to-users',
    sourceLabel: 'Startup School, How to talk to users',
    before: 'No user interview has been run. The repo carries a usability plan with five sessions and a SUS target of 70, and no participants were ever recruited.',
    changed: '',
    proof: '',
  },
  {
    firm: 'Y Combinator',
    rule: 'Do things that do not scale',
    words: 'The most common unscalable thing founders have to do at the start is to recruit users manually.',
    source: 'https://paulgraham.com/ds.html',
    sourceLabel: 'Paul Graham, Do Things that Don\u2019t Scale',
    before: 'Supply is manual: twenty-one direct messages to employees at seven companies in one night, and a founding referrer held by hand because the product has no founding flag.',
    changed: '',
    proof: '',
  },
  {
    firm: 'Sequoia',
    rule: 'Understand through story, not only through data',
    words: 'Diagnose with data, treat with design, but understand through story.',
    source: 'https://sequoiacap.com/article/seven-questions-with-james-buckhouse',
    sourceLabel: 'Seven Questions with James Buckhouse',
    before: 'The story is written: identity stays hidden until a referrer accepts, and nobody is paid to say yes. It came from the founder\u2019s own experience and public labour-market data, not from interviews.',
    changed: '',
    proof: '',
  },
  {
    firm: 'Sequoia',
    rule: 'Build a story-ready product, not a bare MVP',
    words: 'It gets worse for startups launching MVPs instead of an SRP.',
    source: 'https://sequoiacap.com/article/story-driven-design',
    sourceLabel: 'Story Driven Design',
    before: 'An MVP-shaped product: the referral flow works end to end, but the story was written after the build rather than before it.',
    changed: '',
    proof: '',
  },
  {
    firm: 'Linear',
    rule: 'Solve the problem, not the feature',
    words: 'Users will project their needs from the context or product they currently see, not the product that you\u2019re trying to build.',
    source: 'https://linear.app/method/build-with-users',
    sourceLabel: 'Linear Method, Build with users',
    before: 'No user requests have been triaged, because there is no feedback channel beyond support mail, and no session has been watched.',
    changed: '',
    proof: '',
  },
];
