/* Scoring for the compass.
   Weights are summed, then normalized to barycentric coordinates
   (three shares that add up to 1). The plotted point is

     b.word * vertex.word + b.mysticism * vertex.mysticism + b.clarity * vertex.clarity

   so a pure pole lands on that corner and equal weights land on the centroid.
   The triangle is equilateral: Clarity at the top, Word Sorcery at the lower
   left, Mysticism at the lower right.
*/
(function (root) {
  var POLES = ["word", "mysticism", "clarity"];
  var CENTER_SPREAD = 0.12;
  var BLEND_GAP = 0.08;

  function buildGeometry() {
    var side = 240;
    var height = (side * Math.sqrt(3)) / 2;
    var cx = 240;
    var bottom = 278;
    return {
      viewBox: [0, 0, 480, 344],
      word: { x: cx - side / 2, y: bottom },
      mysticism: { x: cx + side / 2, y: bottom },
      clarity: { x: cx, y: bottom - height }
    };
  }

  var GEOMETRY = buildGeometry();

  function clampWeights(weights) {
    var out = { word: 0, mysticism: 0, clarity: 0 };
    POLES.forEach(function (pole) {
      var value = weights && typeof weights[pole] === "number" ? weights[pole] : 0;
      out[pole] = value > 0 ? value : 0;
    });
    return out;
  }

  function sumWeights(list) {
    var total = { word: 0, mysticism: 0, clarity: 0 };
    list.forEach(function (weights) {
      var clean = clampWeights(weights);
      POLES.forEach(function (pole) {
        total[pole] += clean[pole];
      });
    });
    return total;
  }

  function normalize(weights) {
    var clean = clampWeights(weights);
    var sum = clean.word + clean.mysticism + clean.clarity;
    if (sum <= 0) {
      return { word: 1 / 3, mysticism: 1 / 3, clarity: 1 / 3 };
    }
    return {
      word: clean.word / sum,
      mysticism: clean.mysticism / sum,
      clarity: clean.clarity / sum
    };
  }

  function toPercents(bary) {
    var raw = POLES.map(function (pole) {
      return bary[pole] * 100;
    });
    var floors = raw.map(function (value) {
      return Math.floor(value + 1e-10);
    });
    var used = floors.reduce(function (sum, value) {
      return sum + value;
    }, 0);
    var left = 100 - used;
    var order = raw.map(function (value, index) {
      return { index: index, frac: value - Math.floor(value + 1e-10) };
    });
    order.sort(function (a, b) {
      return b.frac - a.frac || a.index - b.index;
    });
    var percents = floors.slice();
    for (var i = 0; i < left; i += 1) {
      percents[order[i].index] += 1;
    }
    return { word: percents[0], mysticism: percents[1], clarity: percents[2] };
  }

  function centroid() {
    return {
      x: (GEOMETRY.word.x + GEOMETRY.mysticism.x + GEOMETRY.clarity.x) / 3,
      y: (GEOMETRY.word.y + GEOMETRY.mysticism.y + GEOMETRY.clarity.y) / 3
    };
  }

  function pointFromBary(bary) {
    return {
      x: bary.word * GEOMETRY.word.x + bary.mysticism * GEOMETRY.mysticism.x + bary.clarity * GEOMETRY.clarity.x,
      y: bary.word * GEOMETRY.word.y + bary.mysticism * GEOMETRY.mysticism.y + bary.clarity * GEOMETRY.clarity.y
    };
  }

  function blendKey(a, b) {
    return POLES.filter(function (pole) {
      return pole === a || pole === b;
    }).join("+");
  }

  function classify(bary) {
    var ranked = POLES.slice().sort(function (a, b) {
      var delta = bary[b] - bary[a];
      if (delta !== 0) return delta;
      return POLES.indexOf(a) - POLES.indexOf(b);
    });
    var spread = bary[ranked[0]] - bary[ranked[2]];
    if (spread <= CENTER_SPREAD) {
      return "center";
    }
    var gapTop = bary[ranked[0]] - bary[ranked[1]];
    var gapRest = bary[ranked[1]] - bary[ranked[2]];
    if (gapTop <= BLEND_GAP && gapRest >= BLEND_GAP) {
      return blendKey(ranked[0], ranked[1]);
    }
    return ranked[0];
  }

  function scoreWeights(weightList) {
    var weights = sumWeights(weightList);
    var bary = normalize(weights);
    return {
      weights: weights,
      bary: bary,
      percents: toPercents(bary),
      point: pointFromBary(bary),
      archetypeId: classify(bary)
    };
  }

  function scoreAnswers(questions, indices) {
    var list = indices.map(function (index, questionIndex) {
      var question = questions[questionIndex];
      var answer = question && question.answers[index];
      if (!answer) {
        throw new Error("Answer " + index + " is missing on question " + (questionIndex + 1));
      }
      return answer.weights;
    });
    return scoreWeights(list);
  }

  function findAnswerIndex(question, predicate) {
    for (var i = 0; i < question.answers.length; i += 1) {
      if (predicate(question.answers[i].weights, i)) return i;
    }
    return -1;
  }

  function pureIndex(question, pole) {
    return findAnswerIndex(question, function (weights) {
      return POLES.every(function (name) {
        var value = weights[name] || 0;
        return name === pole ? value > 0 : value === 0;
      });
    });
  }

  function balancedIndex(question) {
    return findAnswerIndex(question, function (weights) {
      var values = POLES.map(function (pole) {
        return weights[pole] || 0;
      });
      return values[0] > 0 && values[0] === values[1] && values[1] === values[2];
    });
  }

  function selectionForPole(questions, pole) {
    return questions.map(function (question) {
      var index = pureIndex(question, pole);
      if (index < 0) {
        throw new Error("No pure " + pole + " answer on: " + question.text);
      }
      return index;
    });
  }

  function selectionBalanced(questions) {
    return questions.map(function (question) {
      var index = balancedIndex(question);
      if (index < 0) {
        throw new Error("No even three-pole answer on: " + question.text);
      }
      return index;
    });
  }

  function lengthEntry(quiz, lengthId) {
    var list = quiz && quiz.lengths;
    if (!list) return null;
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === lengthId) return list[i];
    }
    return null;
  }

  function questionsForLength(quiz, lengthId) {
    var entry = lengthEntry(quiz, lengthId);
    if (!entry || !quiz || !quiz.questions) return null;
    if (entry.count > quiz.questions.length) return null;
    return quiz.questions.slice(0, entry.count);
  }

  function lengthLabel(quiz, lengthId) {
    var entry = lengthEntry(quiz, lengthId);
    if (!entry) return "";
    return entry.name + " quiz · " + entry.count + " questions";
  }

  function encodeAnswers(indices) {
    return indices.join(",");
  }

  function encodeHash(indices, lengthId) {
    var body = encodeAnswers(indices);
    if (lengthId) return "#r=" + lengthId + "." + body;
    return "#r=" + body;
  }

  function partsToIndices(parts, questions) {
    if (!questions || parts.length !== questions.length) return null;
    var indices = [];
    for (var i = 0; i < parts.length; i += 1) {
      if (!/^[0-9]+$/.test(parts[i])) return null;
      var index = Number(parts[i]);
      if (index >= questions[i].answers.length) return null;
      indices.push(index);
    }
    return indices;
  }

  function parseResultCode(value) {
    if (value == null) return null;
    var raw = String(value).trim();
    if (!raw) return null;
    var lengthId = null;
    var body = raw;
    var match = raw.match(/^([sml])\.(.*)$/);
    if (match) {
      lengthId = match[1];
      body = match[2];
    }
    if (!body) return null;
    return { lengthId: lengthId, parts: body.split(",") };
  }

  function decodeAnswers(value, questions) {
    var parsed = parseResultCode(value);
    if (!parsed) return null;
    return partsToIndices(parsed.parts, questions);
  }

  function decodeResult(value, quiz) {
    var parsed = parseResultCode(value);
    if (!parsed || !quiz) return null;
    var lengthId = parsed.lengthId;
    if (!lengthId) {
      if (parsed.parts.length === 8) lengthId = "s";
      else return null;
    }
    var questions = questionsForLength(quiz, lengthId);
    if (!questions) return null;
    var indices = partsToIndices(parsed.parts, questions);
    if (!indices) return null;
    return { lengthId: lengthId, indices: indices };
  }

  function extractCode(hash, search) {
    var hashText = hash || "";
    if (hashText.charAt(0) === "#") hashText = hashText.slice(1);
    if (hashText.indexOf("r=") === 0) return hashText.slice(2);
    var query = search || "";
    if (query.charAt(0) === "?") query = query.slice(1);
    if (!query) return null;
    var params = new URLSearchParams(query);
    if (!params.has("r")) return null;
    return params.get("r");
  }

  function decodeLocation(hash, search, quiz) {
    var code = extractCode(hash, search);
    if (code == null) return null;
    if (quiz && Array.isArray(quiz.questions) && quiz.lengths) {
      return decodeResult(code, quiz);
    }
    var indices = decodeAnswers(code, quiz);
    if (!indices) return null;
    return { lengthId: indices.length === 8 ? "s" : null, indices: indices };
  }

  function sideLengths(geometry) {
    var g = geometry || GEOMETRY;
    function dist(a, b) {
      var dx = a.x - b.x;
      var dy = a.y - b.y;
      return Math.sqrt(dx * dx + dy * dy);
    }
    return [
      dist(g.word, g.mysticism),
      dist(g.mysticism, g.clarity),
      dist(g.clarity, g.word)
    ];
  }

  var api = {
    POLES: POLES,
    CENTER_SPREAD: CENTER_SPREAD,
    BLEND_GAP: BLEND_GAP,
    GEOMETRY: GEOMETRY,
    clampWeights: clampWeights,
    sumWeights: sumWeights,
    normalize: normalize,
    toPercents: toPercents,
    centroid: centroid,
    pointFromBary: pointFromBary,
    classify: classify,
    scoreWeights: scoreWeights,
    scoreAnswers: scoreAnswers,
    pureIndex: pureIndex,
    balancedIndex: balancedIndex,
    selectionForPole: selectionForPole,
    selectionBalanced: selectionBalanced,
    encodeAnswers: encodeAnswers,
    encodeHash: encodeHash,
    decodeAnswers: decodeAnswers,
    decodeResult: decodeResult,
    decodeLocation: decodeLocation,
    lengthEntry: lengthEntry,
    questionsForLength: questionsForLength,
    lengthLabel: lengthLabel,
    parseResultCode: parseResultCode,
    sideLengths: sideLengths
  };

  root.QuizScore = api;
  if (typeof module === "object" && module.exports && typeof window === "undefined") {
    module.exports = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
