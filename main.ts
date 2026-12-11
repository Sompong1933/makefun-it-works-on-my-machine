// Entry for make.fun bounty:
// "It Works on My Machine: One Line Excuse"
// (u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
//
// The excuse, delivered the moment "it works on my machine" meets a room
// where it very clearly does not: one line, at most 200 characters.

export const excuse =
  "It works on my machine — the laptop where the clock stopped in March, the cache predates the demo, and the CFO is reading my .env over my shoulder.";

if (excuse.length > 200) {
  throw new Error(`Excuse is ${excuse.length} characters, over the 200 limit.`);
}

if (excuse.includes("\n")) {
  throw new Error("Excuse must be a single line.");
}

console.log(excuse);
console.log(`(${excuse.length} characters, one line)`);
