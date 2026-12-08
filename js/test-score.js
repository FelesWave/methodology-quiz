#!/usr/bin/env node
"use strict";

var fs = require("fs");
var path = require("path");
var quiz = require("./quiz-data.js");
var score = require("./score.js");

var failed = 0;

function assert(condition, message) {
  if (!condition) {
    failed += 1;
    console.error("FAIL: " + message);
  }
}

function near(actual, expected, epsilon, message) {
  var ok = Math.abs(actual - expected) <= epsilon;
  assert(ok, message + " (expected " + expected + ", got " + actual + ")");
}

function dist(a, b) {
  var dx = a.x - b.x;
  var dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

var questions = quiz.questions;
assert(questions.length === 24, "quiz bank has 24 questions, got " + questions.length);
assert(quiz.lengths && quiz.lengths.length === 3, "three lengths are defined");
assert(quiz.lengths[0].id === "s" && quiz.lengths[0].count === 8, "short is 8");
assert(quiz.lengths[1].id === "m" && quiz.lengths[1].count === 16, "standard is 16");
assert(quiz.lengths[2].id === "l" && quiz.lengths[2].count === 24, "long is 24");
assert(score.questionsForLength(quiz, "s").length === 8, "short slice is 8");
assert(score.questionsForLength(quiz, "m").length === 16, "standard slice is 16");
assert(score.questionsForLength(quiz, "l").length === 24, "long slice is 24");

var originalOpeners = [
  "You want to explain a new idea to a friend.",
  "A friend asks why you believe something.",
  "You're reading something you can't say in your own words.",
  "You have to explain a tricky idea to someone.",
  "Someone uses a fancy word, and everyone nods along.",
  "When you find out you were wrong, what usually caused it?",
  "You see a bold claim spreading quickly online.",
  "Which of these statements would you trust the most?"
];
originalOpeners.forEach(function (text, index) {
  assert(questions[index].text === text, "original question " + (index + 1) + " is unchanged");
});

questions.forEach(function (question, index) {
  assert(question.text && question.answers.length >= 3, "question " + (index + 1) + " has text and answers");
  question.answers.forEach(function (answer, answerIndex) {
    ["word", "mysticism", "clarity"].forEach(function (pole) {
      var value = answer.weights[pole];
      assert(typeof value === "number" && value >= 0, "q" + (index + 1) + " a" + answerIndex + " weight " + pole);
    });
    var sum = answer.weights.word + answer.weights.mysticism + answer.weights.clarity;
    assert(sum > 0, "q" + (index + 1) + " a" + answerIndex + " is not weightless");
  });
  assert(score.pureIndex(question, "word") >= 0, "q" + (index + 1) + " has pure word");
  assert(score.pureIndex(question, "mysticism") >= 0, "q" + (index + 1) + " has pure mysticism");
  assert(score.pureIndex(question, "clarity") >= 0, "q" + (index + 1) + " has pure clarity");
  assert(score.balancedIndex(question) >= 0, "q" + (index + 1) + " has a balanced answer");
});

["word", "mysticism", "clarity"].forEach(function (pole) {
  assert(quiz.archetypes[pole] && quiz.archetypes[pole].title, "archetype " + pole);
});
["word+mysticism", "word+clarity", "mysticism+clarity", "center"].forEach(function (id) {
  assert(quiz.archetypes[id] && quiz.archetypes[id].description, "archetype " + id);
});

var sides = score.sideLengths();
near(sides[0], sides[1], 1e-6, "side 0 equals side 1");
near(sides[1], sides[2], 1e-6, "side 1 equals side 2");

var center = score.centroid();
["word", "mysticism", "clarity"].forEach(function (pole) {
  var indices = score.selectionForPole(questions, pole);
  var result = score.scoreAnswers(questions, indices);
  near(result.bary[pole], 1, 1e-12, pole + " barycentric share");
  score.POLES.forEach(function (other) {
    if (other !== pole) near(result.bary[other], 0, 1e-12, pole + " has no " + other);
  });
  assert(result.percents[pole] === 100, pole + " percent is 100");
  assert(result.percents.word + result.percents.mysticism + result.percents.clarity === 100, pole + " percents sum to 100");
  near(dist(result.point, score.GEOMETRY[pole]), 0, 1e-6, pole + " point sits on its corner");
  assert(result.archetypeId === pole, pole + " archetype, got " + result.archetypeId);
  assert(score.decodeAnswers(score.encodeAnswers(indices), questions).join(",") === indices.join(","), pole + " round-trip");
});

var balancedIndices = score.selectionBalanced(questions);
var balanced = score.scoreAnswers(questions, balancedIndices);
score.POLES.forEach(function (pole) {
  near(balanced.bary[pole], 1 / 3, 1e-12, "balanced " + pole);
});
near(dist(balanced.point, center), 0, 1e-6, "balanced point is the centroid");
assert(balanced.archetypeId === "center", "balanced archetype is center, got " + balanced.archetypeId);
assert(balanced.percents.word + balanced.percents.mysticism + balanced.percents.clarity === 100, "balanced percents sum to 100");
score.POLES.forEach(function (pole) {
  assert(Math.abs(balanced.percents[pole] - 33) <= 1, "balanced " + pole + " percent near 33");
});

function alternate(first, second) {
  return questions.map(function (_, index) {
    var pole = index % 2 === 0 ? first : second;
    return score.pureIndex(questions[index], pole);
  });
}

[
  ["word", "mysticism", "word+mysticism"],
  ["word", "clarity", "word+clarity"],
  ["mysticism", "clarity", "mysticism+clarity"]
].forEach(function (spec) {
  var indices = alternate(spec[0], spec[1]);
  var result = score.scoreAnswers(questions, indices);
  near(result.bary[spec[0]], 0.5, 1e-12, spec[2] + " share a");
  near(result.bary[spec[1]], 0.5, 1e-12, spec[2] + " share b");
  near(result.bary[score.POLES.filter(function (pole) { return pole !== spec[0] && pole !== spec[1]; })[0]], 0, 1e-12, spec[2] + " third pole");
  var midpoint = {
    x: (score.GEOMETRY[spec[0]].x + score.GEOMETRY[spec[1]].x) / 2,
    y: (score.GEOMETRY[spec[0]].y + score.GEOMETRY[spec[1]].y) / 2
  };
  near(dist(result.point, midpoint), 0, 1e-6, spec[2] + " lies on the edge midpoint");
  assert(result.archetypeId === spec[2], spec[2] + " archetype, got " + result.archetypeId);
});

assert(score.classify({ word: 0.7, mysticism: 0.2, clarity: 0.1 }) === "word", "dominant word");
assert(score.classify({ word: 0.34, mysticism: 0.33, clarity: 0.33 }) === "center", "near center");
assert(score.classify({ word: 1 / 3, mysticism: 1 / 3, clarity: 1 / 3 }) === "center", "exact center");


["s", "m", "l"].forEach(function (lengthId) {
  var set = score.questionsForLength(quiz, lengthId);
  ["word", "mysticism", "clarity"].forEach(function (pole) {
    var indices = score.selectionForPole(set, pole);
    var result = score.scoreAnswers(set, indices);
    near(result.bary[pole], 1, 1e-12, lengthId + " " + pole + " barycentric share");
    assert(result.archetypeId === pole, lengthId + " " + pole + " archetype, got " + result.archetypeId);
    var encoded = score.encodeHash(indices, lengthId);
    var decoded = score.decodeLocation(encoded, "", quiz);
    assert(decoded && decoded.lengthId === lengthId, lengthId + " " + pole + " prefix decoded");
    assert(decoded.indices.join(",") === indices.join(","), lengthId + " " + pole + " round-trip");
  });
  var balancedSet = score.scoreAnswers(set, score.selectionBalanced(set));
  assert(balancedSet.archetypeId === "center", lengthId + " balanced is center, got " + balancedSet.archetypeId);
  near(dist(balancedSet.point, center), 0, 1e-6, lengthId + " balanced point is the centroid");
});


var synthetic = score.scoreWeights([
  { word: 2, mysticism: 1, clarity: 0 },
  { word: 0, mysticism: 0, clarity: 0 }
]);
near(synthetic.bary.word, 2 / 3, 1e-12, "synthetic word");
near(synthetic.bary.mysticism, 1 / 3, 1e-12, "synthetic mysticism");
near(synthetic.point.y, (2 / 3) * score.GEOMETRY.word.y + (1 / 3) * score.GEOMETRY.mysticism.y, 1e-6, "edge point y");

assert(score.decodeAnswers("0,1,2", questions) === null, "short code rejected");
assert(score.decodeAnswers("9,0,0,0,0,0,0,0", score.questionsForLength(quiz, "s")) === null, "missing answer rejected");
assert(score.decodeAnswers("a,0,0,0,0,0,0,0", score.questionsForLength(quiz, "s")) === null, "letter rejected");
assert(score.decodeLocation("#r=nope", "", quiz) === null, "bad hash rejected");

var legacy = score.decodeLocation("#r=0,1,2,3,0,1,2,3", "", quiz);
assert(legacy && legacy.lengthId === "s", "legacy 8-answer hash is short");
assert(legacy.indices.join(",") === "0,1,2,3,0,1,2,3", "legacy indexes are preserved");
var prefixedShort = score.decodeLocation("#r=s.0,1,2,3,0,1,2,3", "", quiz);
assert(prefixedShort && prefixedShort.lengthId === "s" && prefixedShort.indices.join(",") === legacy.indices.join(","), "s. prefix matches legacy");
var legacyResult = score.scoreAnswers(score.questionsForLength(quiz, "s"), legacy.indices);
var prefixedResult = score.scoreAnswers(score.questionsForLength(quiz, "s"), prefixedShort.indices);
assert(legacyResult.archetypeId === prefixedResult.archetypeId, "legacy and s. prefix score the same archetype");
score.POLES.forEach(function (pole) {
  near(legacyResult.bary[pole], prefixedResult.bary[pole], 1e-12, "legacy and s. prefix share " + pole);
});

var standardCode = "m." + Array(16).fill(0).join(",");
var standard = score.decodeLocation("#r=" + standardCode, "", quiz);
assert(standard && standard.lengthId === "m" && standard.indices.length === 16, "standard prefix decodes 16 answers");
var longCode = "l." + Array(24).fill(1).join(",");
var longResult = score.decodeLocation("#r=" + longCode, "", quiz);
assert(longResult && longResult.lengthId === "l" && longResult.indices.length === 24, "long prefix decodes 24 answers");
assert(score.decodeLocation("#r=m.0,0,0,0,0,0,0,0", "", quiz) === null, "standard prefix with 8 answers rejected");
assert(score.decodeLocation("#r=l.0,0,0,0,0,0,0,0", "", quiz) === null, "long prefix with 8 answers rejected");
assert(score.decodeLocation("#r=0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0", "", quiz) === null, "unprefixed 16-answer link rejected");
assert(score.decodeLocation("#r=x.0,0,0,0,0,0,0,0", "", quiz) === null, "unknown prefix rejected");
assert(score.decodeLocation("", "?r=0,0,0,0,0,0,0,0", quiz).indices.length === 8, "query string accepted as short");
assert(score.decodeLocation("", "?r=0,0,0,0,0,0,0,0", quiz).lengthId === "s", "query string is short");
assert(score.decodeLocation("#r=1,1,1,1,1,1,1,1", "?r=0,0,0,0,0,0,0,0", quiz).indices.join(",") === "1,1,1,1,1,1,1,1", "hash wins over query");
assert(score.decodeLocation("#r=s.1,1,1,1,1,1,1,1", "?r=0,0,0,0,0,0,0,0", quiz).lengthId === "s", "prefixed hash wins over query");

var root = path.join(__dirname, "..");
var html = fs.readFileSync(path.join(root, "index.html"), "utf8");
var css = fs.readFileSync(path.join(root, "css", "styles.css"), "utf8");
[
  "<title>",
  'name="description"',
  'rel="canonical"',
  'name="theme-color"',
  "assets/favicon.svg",
  "assets/favicon.png",
  "assets/apple-touch-icon.png",
  'property="og:title"',
  'property="og:description"',
  'property="og:type"',
  'property="og:url"',
  'property="og:image"',
  'property="og:image:width"',
  'property="og:image:height"',
  'property="og:image:alt"',
  'property="og:site_name"',
  'name="twitter:card"',
  "summary_large_image",
  "https://feleswave.github.io/methodology-quiz/",
  "assets/og-image.png",
  "Georgia"
].forEach(function (needle) {
  assert(html.indexOf(needle) !== -1 || css.indexOf(needle) !== -1, "missing " + needle);
});

assert(css.indexOf("prefers-reduced-motion") !== -1, "reduced motion is respected");
assert(css.indexOf(":focus-visible") !== -1, "focus-visible styles exist");
assert(!/googleapis|google-analytics|googletagmanager|jsdelivr|unpkg|cdnjs/i.test(html + css), "no external trackers or CDNs");

function pngSize(file) {
  var buf = fs.readFileSync(file);
  assert(buf.subarray(0, 8).toString("hex") === "89504e470d0a1a0a", file + " is a png");
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

var og = pngSize(path.join(root, "assets", "og-image.png"));
assert(og.width === 1200 && og.height === 630, "og image is 1200x630, got " + og.width + "x" + og.height);
var touch = pngSize(path.join(root, "assets", "apple-touch-icon.png"));
assert(touch.width === 180 && touch.height === 180, "apple touch icon is 180");
var favicon = pngSize(path.join(root, "assets", "favicon.png"));
assert(favicon.width === 32 && favicon.height === 32, "favicon png is 32");


/* Thirteen archetype regions. */
var ALL_ARCHETYPES = [
  "word", "mysticism", "clarity",
  "word+mysticism", "word+clarity", "mysticism+clarity",
  "word>mysticism", "mysticism>word", "word>clarity", "clarity>word",
  "mysticism>clarity", "clarity>mysticism", "center"
];
assert(Object.keys(quiz.archetypes).length === 13, "13 archetypes are defined, got " + Object.keys(quiz.archetypes).length);
assert(quiz.archetypeOrder && quiz.archetypeOrder.length === 13, "archetypeOrder lists 13 ids");
ALL_ARCHETYPES.forEach(function (id) {
  var a = quiz.archetypes[id];
  assert(a, "archetype " + id + " exists");
  ["title", "tagline", "description", "strengths", "blindSpots"].forEach(function (field) {
    assert(a && typeof a[field] === "string" && a[field].length > 0, "archetype " + id + " has " + field);
  });
  assert(quiz.archetypeOrder.indexOf(id) !== -1, "archetypeOrder includes " + id);
});
var titlesSeen = {};
Object.keys(quiz.archetypes).forEach(function (id) {
  var title = quiz.archetypes[id].title;
  assert(!titlesSeen[title], "archetype title is unique: " + title);
  titlesSeen[title] = true;
});

var regionCases = [
  [{ word: 1, mysticism: 0, clarity: 0 }, "word"],
  [{ word: 0, mysticism: 1, clarity: 0 }, "mysticism"],
  [{ word: 0, mysticism: 0, clarity: 1 }, "clarity"],
  [{ word: 0.5, mysticism: 0.5, clarity: 0 }, "word+mysticism"],
  [{ word: 0.5, mysticism: 0, clarity: 0.5 }, "word+clarity"],
  [{ word: 0, mysticism: 0.5, clarity: 0.5 }, "mysticism+clarity"],
  [{ word: 0.62, mysticism: 0.36, clarity: 0.02 }, "word>mysticism"],
  [{ word: 0.36, mysticism: 0.62, clarity: 0.02 }, "mysticism>word"],
  [{ word: 0.62, mysticism: 0.02, clarity: 0.36 }, "word>clarity"],
  [{ word: 0.36, mysticism: 0.02, clarity: 0.62 }, "clarity>word"],
  [{ word: 0.02, mysticism: 0.62, clarity: 0.36 }, "mysticism>clarity"],
  [{ word: 0.02, mysticism: 0.36, clarity: 0.62 }, "clarity>mysticism"],
  [{ word: 1 / 3, mysticism: 1 / 3, clarity: 1 / 3 }, "center"],
  [{ word: 0.5, mysticism: 0.25, clarity: 0.25 }, "word"],
  [{ word: 0.85, mysticism: 0.1, clarity: 0.05 }, "word"]
];
regionCases.forEach(function (c) {
  var got = score.classify(c[0]);
  assert(got === c[1], "region " + JSON.stringify(c[0]) + " -> " + c[1] + ", got " + got);
});

/* Boundaries: inclusive where the rule says <=, exclusive where it says <. */
var C = score.REGION_CENTER_SPREAD;
var E = score.REGION_EVEN_BLEND;
var T = score.REGION_PAIR_TAIL;
function shares(p1, p2, p3) { return { clarity: p1, word: p2, mysticism: p3 }; }
// center boundary on spread = p1 - p3
var onCenter = shares((1 + C) / 3 + 0, (1 - C / 2) / 3, (1 - C / 2) / 3);
// construct exactly: p1 = 1/3 + 2C/3? Simpler: use p1 = (1+2s)/3? Let s = spread.
function tripleForSpread(s) {
  // p2 = p3, p1 = p3 + s, p1 + 2 p3 = 1 -> p3 = (1 - s) / 3, p1 = p3 + s
  var p3 = (1 - s) / 3;
  return shares(p3 + s, p3, p3);
}
assert(score.classify(tripleForSpread(C)) === "center", "spread exactly CENTER is center, got " + score.classify(tripleForSpread(C)));
assert(score.classify(tripleForSpread(C + 0.01)) === "clarity", "spread just above CENTER with equal lower poles is pure, got " + score.classify(tripleForSpread(C + 0.01)));

// On an edge (p3 = 0): even blend when p1 - p2 <= EVEN, leaning when EVEN < p1 - p2 and p2 >= TAIL, pure when p2 < TAIL.
function edge(p1) { return shares(p1, 1 - p1, 0); } // clarity leads, word second
var evenEdgeTop = (1 + E) / 2; // p1 - p2 = E
assert(score.classify(edge(evenEdgeTop)) === "word+clarity", "edge at lead == EVEN is even blend, got " + score.classify(edge(evenEdgeTop)));
assert(score.classify(edge(evenEdgeTop + 0.01)) === "clarity>word", "edge just past EVEN is leaning, got " + score.classify(edge(evenEdgeTop + 0.01)));
var pureEdgeTop = 1 - T; // p2 = T
assert(score.classify(edge(pureEdgeTop)) === "clarity>word", "edge at second == TAIL is still leaning, got " + score.classify(edge(pureEdgeTop)));
assert(score.classify(edge(pureEdgeTop + 0.01)) === "clarity", "edge past TAIL is pure, got " + score.classify(edge(pureEdgeTop + 0.01)));

// Ties are deterministic: equal top two -> even blend; equal lower two -> pure leader.
assert(score.classify({ word: 0.45, mysticism: 0.45, clarity: 0.10 }) === "word+mysticism", "tied top two is even blend");
assert(score.classify({ word: 0.6, mysticism: 0.2, clarity: 0.2 }) === "word", "tied lower two is pure leader");

// Every point on a fine grid maps to exactly one known archetype, and all 13 appear.
var gridN = 60;
var seen = {};
var gridCount = 0;
for (var gi = 0; gi <= gridN; gi += 1) {
  for (var gj = 0; gj <= gridN - gi; gj += 1) {
    var b = { clarity: gi / gridN, word: gj / gridN, mysticism: (gridN - gi - gj) / gridN };
    var id = score.classify(b);
    assert(ALL_ARCHETYPES.indexOf(id) !== -1 && quiz.archetypes[id], "grid point maps to a known archetype: " + id);
    seen[id] = true;
    gridCount += 1;
  }
}
ALL_ARCHETYPES.forEach(function (id) {
  assert(seen[id], "archetype region " + id + " appears in the triangle");
});
assert(gridCount > 1000, "grid covered the triangle");

// Unnormalized weights give the same region as normalized shares.
assert(score.classify({ word: 6, mysticism: 3, clarity: 1 }) === score.classify({ word: 0.6, mysticism: 0.3, clarity: 0.1 }), "classify normalizes its input");

// Old 8-answer links still decode and land in a known archetype at every length.
["s", "m", "l"].forEach(function (lengthId) {
  var set = score.questionsForLength(quiz, lengthId);
  var reached = {};
  for (var trial = 0; trial < 4000; trial += 1) {
    var idx = set.map(function (q) { return Math.floor(Math.random() * q.answers.length); });
    var code = score.encodeHash(idx, lengthId);
    var decoded = score.decodeLocation(code, "", quiz);
    assert(decoded && decoded.lengthId === lengthId, lengthId + " link decodes");
    var r = score.scoreAnswers(set, decoded.indices);
    assert(quiz.archetypes[r.archetypeId], lengthId + " result has archetype " + r.archetypeId);
    reached[r.archetypeId] = true;
  }
});
var oldLink = score.decodeLocation("#r=0,3,1,3,2,2,2,3", "", quiz);
assert(oldLink && oldLink.lengthId === "s", "old 8-answer link decodes as short");
var oldResult = score.scoreAnswers(score.questionsForLength(quiz, "s"), oldLink.indices);
assert(quiz.archetypes[oldResult.archetypeId], "old link gets a known archetype: " + oldResult.archetypeId);

if (failed) {
  console.error(failed + " check(s) failed");
  process.exit(1);
}

console.log("All scoring checks passed.");
console.log("Pure corners, balanced centroid, and the three edge midpoints land where they should.");
