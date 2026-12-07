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
assert(questions.length === 8, "quiz has 8 questions");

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

var synthetic = score.scoreWeights([
  { word: 2, mysticism: 1, clarity: 0 },
  { word: 0, mysticism: 0, clarity: 0 }
]);
near(synthetic.bary.word, 2 / 3, 1e-12, "synthetic word");
near(synthetic.bary.mysticism, 1 / 3, 1e-12, "synthetic mysticism");
near(synthetic.point.y, (2 / 3) * score.GEOMETRY.word.y + (1 / 3) * score.GEOMETRY.mysticism.y, 1e-6, "edge point y");

assert(score.decodeAnswers("0,1,2", questions) === null, "short code rejected");
assert(score.decodeAnswers("9,0,0,0,0,0,0,0", questions) === null, "missing answer rejected");
assert(score.decodeAnswers("a,0,0,0,0,0,0,0", questions) === null, "letter rejected");
assert(score.decodeLocation("#r=nope", "", questions) === null, "bad hash rejected");
assert(score.decodeLocation("", "?r=0,0,0,0,0,0,0,0", questions).length === 8, "query string accepted");
assert(score.decodeLocation("#r=1,1,1,1,1,1,1,1", "?r=0,0,0,0,0,0,0,0", questions).join(",") === "1,1,1,1,1,1,1,1", "hash wins over query");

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
  "https://example.com/",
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

if (failed) {
  console.error(failed + " check(s) failed");
  process.exit(1);
}

console.log("All scoring checks passed.");
console.log("Pure corners, balanced centroid, and the three edge midpoints land where they should.");
