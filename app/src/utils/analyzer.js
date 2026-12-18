// src/utils/analyzer.js

export const SAMPLES = {
  viral: "BREAKING!! Doctors have discovered that drinking hot water with lemon CURES cancer in just 7 days. Big Pharma doesn't want you to know this — they have been hiding this secret cure for decades! 5G towers are also weakening our immune systems and making the virus spread faster. Share this message with 10 friends before it gets deleted!!",
  credible: "According to a study published in the journal Nature, global average temperatures have risen by roughly 1.2°C since pre-industrial times. Researchers at NASA's Goddard Institute report that last year was the warmest on record. A spokesperson for the World Meteorological Organization said human activity remains the dominant driver of observed warming, a conclusion supported by decades of data.",
  mixed: "A viral post claims everyone must drink eight glasses of water a day, and that coffee causes cancer so it should be avoided completely. It is true that good hydration matters for your health. But the eight-glasses rule was never backed by strong evidence, and studies show moderate coffee drinking is generally considered safe."
};

const KB = [
  { any: [["5g"], ["covid", "coronavirus", "virus", "immune", "pandemic", "spread"]],
    verdict: "false",
    finding: "Viruses cannot travel on radio waves, and 5G does not weaken the immune system. COVID-19 spreads through airborne droplets.",
    sources: [{ name: "WHO myth-busters", url: "https://www.who.int/emergencies/diseases/novel-coronavirus-2019/advice-for-public/myth-busters" }, { name: "Reuters Fact Check", url: "https://www.reuters.com/fact-check/" }] },
  { any: [["vaccine", "vaccines", "vaccination", "vaccinated", "mmr"], ["autism"]],
    verdict: "false",
    finding: "Large-scale studies across millions of children have found no link between vaccines and autism. The 1998 paper that started this claim was retracted.",
    sources: [{ name: "WHO on vaccine safety", url: "https://www.who.int/news-room/questions-and-answers/item/immunization-vaccine-safety" }, { name: "Reuters Fact Check", url: "https://www.reuters.com/fact-check/" }] },
  { any: [["cures", "cure", "cured", "curing"], ["cancer", "tumor"]],
    verdict: "false",
    finding: "No single food, drink, or home remedy cures cancer. Claims like this can delay real treatment.",
    sources: [{ name: "Cancer Research UK", url: "https://www.cancerresearchuk.org/about-cancer" }, { name: "AP Fact Check", url: "https://apnews.com/hub/fact-checking" }] },
  { any: [["flat earth", "earth is flat", "flat earth"]],
    verdict: "false",
    finding: "Earth is an oblate spheroid — confirmed by direct observation, satellite imagery, physics, and every space program since the 1960s.",
    sources: [{ name: "Snopes", url: "https://www.snopes.com" }, { name: "Reuters Fact Check", url: "https://www.reuters.com/fact-check/" }] },
  { any: [["microchip", "chipped", "tracking chip"], ["vaccine", "vaccines", "bill gates"]],
    verdict: "false",
    finding: "There is no microchip in any vaccine. This claim has been repeatedly fact-checked and has no basis in reality.",
    sources: [{ name: "Reuters Fact Check", url: "https://www.reuters.com/fact-check/" }, { name: "Full Fact", url: "https://fullfact.org" }] },
  { any: [["10% of our brain", "10% of the brain", "ten percent of"]],
    verdict: "false",
    finding: "We use virtually all of our brain. Brain imaging shows activity throughout, even during sleep.",
    sources: [{ name: "Snopes", url: "https://www.snopes.com" }] },
  { any: [["great wall of china", "great wall"], ["space", "moon", "orbit"]],
    verdict: "false",
    finding: "The Great Wall is long but narrow — it is not visible from the Moon, and barely distinguishable from low orbit without aid.",
    sources: [{ name: "Snopes", url: "https://www.snopes.com" }] },
  { any: [["knuckles", "cracking", "crack my knuckles", "crack their knuckles"], ["arthritis"]],
    verdict: "false",
    finding: "Studies comparing knuckle-crackers and non-crackers found no link to arthritis. The popping sound is gas bubbles in joint fluid.",
    sources: [{ name: "Snopes", url: "https://www.snopes.com" }] },
  { any: [["sugar"], ["hyper", "hyperactive", "hyperactivity", "wild"]],
    verdict: "false",
    finding: "Controlled studies show sugar does not make children hyperactive. Parents rate their kids as more hyper when they merely believe sugar was consumed — expectation, not chemistry.",
    sources: [{ name: "Snopes", url: "https://www.snopes.com" }] },
  { any: [["carrots"], ["night vision", "see in the dark", "eyesight"]],
    verdict: "misleading",
    finding: "Carrots contain vitamin A, which supports eye health — but they don't grant night vision. This belief was amplified by British WWII propaganda.",
    sources: [{ name: "Snopes", url: "https://www.snopes.com" }] },
  { any: [["coffee"], ["cancer"]],
    verdict: "mixed",
    finding: "Older studies once linked coffee to cancer, but larger reviews reversed that. Moderate coffee drinking is generally considered safe.",
    sources: [{ name: "Reuters Fact Check", url: "https://www.reuters.com/fact-check/" }] },
  { any: [["eight glasses", "8 glasses"], ["water"]],
    verdict: "mixed",
    finding: "Hydration matters, but the eight-glasses-a-day rule was never based on strong evidence.",
    sources: [{ name: "Snopes", url: "https://www.snopes.com" }, { name: "Reuters Fact Check", url: "https://www.reuters.com/fact-check/" }] },
  { any: [["full moon"], ["crime", "births", "sleep", "accidents", "emergency"]],
    verdict: "mixed",
    finding: "Large studies find no meaningful effect of the full moon on crime, births, or hospital visits.",
    sources: [{ name: "Snopes", url: "https://www.snopes.com" }] },
  { any: [["climate change", "global warming", "warming"], ["human", "humans", "human activity", "emissions"]],
    verdict: "supported",
    finding: "Human activity is the dominant driver of observed warming, per decades of measurements and the consensus of scientific academies worldwide.",
    sources: [{ name: "NASA Climate Evidence", url: "https://climate.nasa.gov/evidence/" }, { name: "IPCC", url: "https://www.ipcc.ch" }] }
];

const SIGNALS = [
  { words: ["you won't believe", "shocking", "jaw-dropping", "bombshell", "mind-blowing"], name: "Clickbait sensationalism", why: "Emotional hooks designed to make you click, not inform you." },
  { words: ["share this", "forward this", "send this to", "before it gets deleted", "before it's deleted", "copy and paste"], name: "Chain-letter pressure", why: "Urgent sharing instructions are a hallmark of viral hoaxes, not journalism." },
  { words: ["big pharma", "they don't want you to know", "don't want you to know", "wake up", "do your own research", "mainstream media won't", "the truth they hide"], name: "Trust-the-underdog framing", why: "Positions itself as a hidden truth being suppressed — a classic misinformation tactic." },
  { words: ["secret cure", "miracle", "miraculous", "instantly cures", "doctors hate"], name: "Miracle-claim language", why: "Miracle-cure framing is used to sell false health claims." },
  { words: ["sources say", "an insider", "insider reveals", "people are saying", "whistleblower reveals", "experts claim"], name: "Unnamed sources", why: "Real journalism names its sources; hoaxes hide behind vague authority." },
  { words: ["get rich", "guaranteed returns", "act now", "limited time", "passive income", "investment opportunity", "earn $"], name: "Scam-pattern wording", why: "Money-making urgency patterns match known scam scripts." }
];

const ATTRIBUTION = ["according to", "published in", "study", "researchers", "spokesperson", "journal", "institute", "university", "data", "official", "professor", "nasa", "who ", "wmo"];

const VERDICTS = {
  false: { cls: "v-false", label: "False" },
  misleading: { cls: "v-mislead", label: "Misleading" },
  mixed: { cls: "v-mixed", label: "Needs verification" },
  supported: { cls: "v-credible", label: "Supported" }
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const splitSentences = (text) => text.replace(/\s+/g, " ").split(/(?<=[.!?…])\s+/).map((s) => s.trim()).filter((s) => s.length > 2);

const isShouty = (s) => {
  const letters = s.replace(/[^A-Za-z]/g, "");
  if (letters.length < 6) return false;
  const upper = s.replace(/[^A-Z]/g, "").length;
  return upper / letters.length > 0.6;
};

const hasAll = (low, groups) => groups.every((g) => g.some((w) => low.includes(w)));

export function analyze(text) {
  const sentences = splitSentences(text);
  const words = text.toLowerCase().split(/\s+/).filter(Boolean).length || 1;

  const results = sentences.map((raw, i) => {
    const low = raw.toLowerCase();
    const kb = KB.find((e) => hasAll(low, e.any)) || null;
    const signal = SIGNALS.find((sig) => sig.words.some((w) => low.includes(w))) || null;
    const shouty = isShouty(raw);
    const bangs = (raw.match(/!!+|\?!|\?\?/g) || []).length;
    return { i, raw, kb, signal, shouty, bangs };
  });

  const falseHits = results.filter((r) => r.kb && r.kb.verdict === "false");
  const misleadHits = results.filter((r) => r.kb && r.kb.verdict === "misleading");
  const mixedHits = results.filter((r) => r.kb && r.kb.verdict === "mixed");
  const supportedHits = results.filter((r) => r.kb && r.kb.verdict === "supported");
  const signalCount = results.filter((r) => r.signal).length;
  const shoutyCount = results.filter((r) => r.shouty).length;
  const bangCount = results.reduce((a, r) => a + r.bangs, 0);
  const attribution = ATTRIBUTION.filter((a) => text.toLowerCase().includes(a)).length;
  const signalScore = signalCount + shoutyCount * 2 + bangCount;
  const density = signalScore / words * 100;

  let verdict, title, blurb;
  if (falseHits.length) {
    verdict = "v-false"; title = "False";
    blurb = "This text contains claims that are demonstrably false and match well-documented misinformation. Don't share it — you'd be passing on a known hoax.";
  } else if (signalScore > 0 && density >= 6 || misleadHits.length && density >= 2) {
    verdict = "v-mislead"; title = "Misleading";
    blurb = "The topic may be real, but the framing relies on manipulative tactics and exaggeration. Treat every claim in it as unverified until you check the sources.";
  } else if (mixedHits.length || misleadHits.length) {
    verdict = "v-mixed"; title = "Needs verification";
    blurb = "Some claims check out, others don't — or the evidence is genuinely mixed. Read the claim-by-claim breakdown before deciding whether to share.";
  } else if (supportedHits.length && density < 2 || attribution >= 2 && density < 2 && !signalCount) {
    verdict = "v-credible"; title = "Credible";
    blurb = "No red flags found, and claims are attributed to named, verifiable sources. Still worth an independent check before you act on it.";
  } else if (signalCount === 0 && attribution === 0 && words < 25) {
    verdict = "v-mixed"; title = "Not enough to verify";
    blurb = "A short text like this usually can't be verified on its own. Give it to a search engine first — who published it, and who else is reporting it?";
  } else {
    verdict = "v-mixed"; title = "Needs verification";
    blurb = "We found no known false claims, but not enough attribution to trustworthy sources either. Apply the verification techniques below before sharing.";
  }

  const claimRows = results.filter((r) => r.kb);
  const flagRows = results.filter((r) => r.signal || r.shouty || r.bangs);
  const sourceSet = new Set();
  claimRows.forEach((r) => r.kb.sources.forEach((s) => sourceSet.add(s.url)));

  return { results, sentences, verdict, title, blurb, claimRows, flagRows, sourceCount: sourceSet.size };
}

export { VERDICTS };