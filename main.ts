// One Line: The Funniest Reason You Are Running Late Today
//
// Strategy, from one-liner craft: a premise hook that plants a misleading
// expectation, a hinge word that gets reinterpreted, and a turn that lands
// on (or beside) the final word — then stop. Nothing after the reveal.
// Specific detail beats general complaint, so every candidate below is a
// small concrete scene rather than a stock excuse (no traffic, no
// oversleeping, no broken alarm). Twenty lines were written, each scored
// against the five judge criteria, and the program ships exactly one.
//
// Judge criteria, in the order the brief gives them:
//   1. genuinely funny, lands without context
//   2. unexpected turn, not a stock excuse
//   3. memorable / quotable
//   4. vivid, specific small scene
//   5. tight — every word earns its place, punch by the end
//
// Weights favour the first three criteria, because a line that is merely
// vivid and tight but not funny, surprising, or repeatable loses. Funny
// and unexpected get 5 each, memorable 4, vivid and tight 3 each.

import { mkdirSync, writeFileSync } from "node:fs";

type Scores = readonly [number, number, number, number, number];

interface Candidate {
  line: string;
  scores: Scores; // [funny, unexpected, memorable, vivid, tight], each 0-10
  mechanism: string;
}

const WEIGHTS: Scores = [5, 5, 4, 3, 3];
const MAX_SCORE = 10; // weighted average, so the ceiling is 10.00

const CANDIDATES: Candidate[] = [
  {
    line: "A kid on a tricycle pulled me over, checked my license, and fined me three dinosaur stickers.",
    scores: [9.5, 9.5, 9.5, 10, 9],
    mechanism:
      "Authority scene shrunk to toddler scale; 'pulled me over' plants a real traffic stop, the tricycle reinterprets it, and the penalty escalates to the final reveal: dinosaur stickers — the specific kind a kid would actually charge.",
  },
  {
    line: "I held the door for one person and accidentally became doorman for an entire wedding.",
    scores: [9, 9, 9, 8.5, 9],
    mechanism:
      "Politeness trap: one small courtesy snowballs into a job title; 'entire wedding' is the scale reveal saved for the end.",
  },
  {
    line: "Two kids held a full funeral procession for their goldfish across my driveway, and respect is respect.",
    scores: [9, 9.5, 9.5, 9, 7.5],
    mechanism:
      "Solemn ceremony, tiny deceased; the deadpan verdict 'respect is respect' reframes being blocked as a moral duty.",
  },
  {
    line: "My neighbor's toddler locked us both out, then demanded fruit snacks as ransom.",
    scores: [9, 9, 8.5, 9, 9],
    mechanism:
      "Hostage negotiation at snack scale; 'ransom' is the hinge word reinterpreted by everything before it.",
  },
  {
    line: "I got into a staring contest with a baby on the bus, and I refuse to lose to someone without teeth.",
    scores: [9, 8.5, 9, 8.5, 8],
    mechanism:
      "Competitive pride against a hopeless opponent; the insult 'without teeth' is withheld until the last word.",
  },
  {
    line: "My cat sat on my car keys like a tiny, furry tollbooth.",
    scores: [8.5, 8.5, 9, 8.5, 9.5],
    mechanism:
      "One simile does all the work: the cat is not blocking the keys, she is charging for passage.",
  },
  {
    line: "My barber started telling a story with clippers in his hand, so legally I had to hear the ending.",
    scores: [8.5, 8.5, 8, 9, 8],
    mechanism:
      "Captive audience made literal; 'legally' inflates politeness into obligation, 'ending' closes the trap.",
  },
  {
    line: "I got trapped in my own hoodie and briefly became a haunted tent.",
    scores: [8.5, 9, 8.5, 8.5, 9],
    mechanism:
      "Self-inflicted slapstick; the hoodie is reinterpreted as architecture, with 'tent' as the final image.",
  },
  {
    line: "I was trapped in a revolving door behind a man carrying a wedding cake and absolutely no regrets.",
    scores: [8.5, 8.5, 8, 9.5, 8],
    mechanism:
      "Slow-motion hazard plus character judgment; 'no regrets' turns a delay into a portrait of the man.",
  },
  {
    line: "A goose blocked my driveway and accepted my apology before letting me leave.",
    scores: [8, 8.5, 8, 8.5, 8.5],
    mechanism:
      "Negotiation with an animal who clearly holds the power; the apology implies a fault never explained.",
  },
  {
    line: "I tried to leave quietly and stepped on every squeaky toy my dog owns, in order.",
    scores: [8, 8, 7.5, 9, 8.5],
    mechanism:
      "Escalating sound effects in a dark hallway; the prim little qualifier 'in order' is the turn.",
  },
  {
    line: "My dog buried my shoe, then joined the search party with suspicious enthusiasm.",
    scores: [8, 8, 7.5, 8.5, 8.5],
    mechanism:
      "The culprit volunteers for the investigation; 'suspicious enthusiasm' convicts him in two words.",
  },
  {
    line: "A pigeon stole my croissant and strutted off like it owned the bakery.",
    scores: [8, 7.5, 7.5, 9, 8.5],
    mechanism:
      "Petty theft with landlord energy; the strut, not the theft, is the joke's engine.",
  },
  {
    line: "I waved back at someone who wasn't waving at me, then had to pretend I love that building.",
    scores: [8, 7.5, 8.5, 8, 7.5],
    mechanism:
      "Social embarrassment covered by a worse lie; 'that building' lands the commitment to the bit.",
  },
  {
    line: "My GPS said 'recalculating' in a tone that made me pull over and reflect.",
    scores: [7.5, 8, 7.5, 7.5, 8.5],
    mechanism:
      "Machine judgment taken personally; 'reflect' reinterprets a wrong turn as a life audit.",
  },
  {
    line: "The bus driver and I made eye contact, so I had to pretend that was my stop.",
    scores: [7.5, 7.5, 8, 8, 8.5],
    mechanism:
      "Politeness as self-sabotage; one glance commits the narrator to the wrong street.",
  },
  {
    line: "I answered to 'Brian' at the coffee shop and had to see that life through.",
    scores: [7.5, 8, 7.5, 7.5, 8],
    mechanism:
      "Mistaken identity accepted out of momentum; 'that life' inflates a latte into a destiny.",
  },
  {
    line: "A duck followed me to my car, so I slowed down to keep things from getting weird.",
    scores: [7.5, 8, 7, 8.5, 8.5],
    mechanism:
      "Courtesy extended to a duck; the narrator manages the duck's feelings instead of his schedule.",
  },
  {
    line: "My neighbor's sprinkler ambushed me, and I had to change into a drier personality.",
    scores: [7.5, 8.5, 7.5, 8, 8],
    mechanism:
      "Wardrobe change reinterpreted as identity change; 'personality' is the sideways final word.",
  },
  {
    line: "I spent ten minutes convincing my Roomba that the rug fringe was not a hostage.",
    scores: [7.5, 8, 7, 8.5, 8],
    mechanism:
      "Negotiation with an appliance over a textile; 'hostage' escalates a stuck vacuum into a standoff.",
  },
];

function weightedScore(candidate: Candidate): number {
  const totalWeight = WEIGHTS.reduce((sum, w) => sum + w, 0);
  const weighted = candidate.scores.reduce(
    (sum, score, i) => sum + score * WEIGHTS[i],
    0,
  );
  return weighted / totalWeight;
}

function validate(candidate: Candidate, seen: Set<string>): void {
  const { line, scores, mechanism } = candidate;
  const fail = (reason: string): never => {
    throw new Error(`Invalid candidate ${JSON.stringify(line)}: ${reason}`);
  };

  if (line.length < 1 || line.length > 200) {
    fail(`length ${line.length} is outside 1-200 characters`);
  }
  if (/[\r\n]/.test(line)) fail("contains a line break; must be one line");
  if (line !== line.trim()) fail("has leading or trailing space");
  if (line.includes("  ")) fail("contains a double space");
  if (!/[.!?]$/.test(line)) fail("missing terminal punctuation");
  const words = line.split(" ").length;
  if (words < 5 || words > 30) fail(`word count ${words} is not sensible`);
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    fail("does not round-trip as UTF-8");
  }
  if (seen.has(line)) fail("duplicate line");
  seen.add(line);
  if (scores.length !== WEIGHTS.length) fail("must score all five criteria");
  for (const score of scores) {
    if (!Number.isFinite(score) || score < 0 || score > 10) {
      fail(`score ${score} is outside 0-10`);
    }
  }
  if (mechanism.trim().length === 0) fail("missing mechanism note");
}

// Deterministic ranking: weighted total first, then the shorter line,
// then the earlier candidate. No randomness, no clock, no environment.
function rank(candidates: Candidate[]): Candidate[] {
  return candidates
    .map((candidate, index) => ({ candidate, index }))
    .sort((a, b) => {
      const byScore = weightedScore(b.candidate) - weightedScore(a.candidate);
      if (byScore !== 0) return byScore;
      const byLength = a.candidate.line.length - b.candidate.line.length;
      if (byLength !== 0) return byLength;
      return a.index - b.index;
    })
    .map(({ candidate }) => candidate);
}

function main(): void {
  const seen = new Set<string>();
  for (const candidate of CANDIDATES) validate(candidate, seen);

  const [winner, runnerUp] = rank(CANDIDATES);
  if (winner.line.length > 140) {
    throw new Error(
      `Winner is ${winner.line.length} characters; target is at most 140`,
    );
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", `${winner.line}\n`, "utf8");

  console.log(`Winner (${winner.line.length} chars, score ${weightedScore(winner).toFixed(2)}/${MAX_SCORE.toFixed(2)}):`);
  console.log(winner.line);
  console.log(
    `Runner-up (${runnerUp.line.length} chars, score ${weightedScore(runnerUp).toFixed(2)}/${MAX_SCORE.toFixed(2)}):`,
  );
  console.log(runnerUp.line);
}

main();
