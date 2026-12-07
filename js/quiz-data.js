/* Word Sorcery · Mysticism · Clarity
   Edit the quiz here. There is no build step.

   Each answer carries weights for three poles: word, mysticism, clarity.
   Use non-negative numbers. They do not need to add up to any fixed total.
   The result is each pole's share of the weight collected across all eight answers.

   A pure pull puts weight on one pole and zero on the others:
     { word: 3, mysticism: 0, clarity: 0 }
   An even pull uses the same positive number on all three:
     { word: 1, mysticism: 1, clarity: 1 }

   The share link stores the chosen answer index on each question, counting from
   zero, separated by commas: #r=0,2,1,3,0,2,1,3
   Archetype texts live at the bottom of this file, under the same keys the
   scorer produces: word, mysticism, clarity, word+mysticism, word+clarity,
   mysticism+clarity, and center.
*/
(function (root) {
  var data = {
    title: "Word Sorcery · Mysticism · Clarity",
    kicker: "A compass for claims",
    lede: "How you justify what you say, and how you say it.",
    intro: [
      "This short quiz looks at something most of us never stop to notice: how we back up what we believe, and how we put it into words.",
      "Word Sorcery trusts careful, elaborate language — the right terms, and fine distinctions — to make a thought exact. Mysticism trusts a knowing that arrives before words, and is never fully captured by them. Clarity trusts the shortest sentence that still says the thing, and wants to know what would prove it wrong.",
      "Eight questions. No grade. At the end, a point on a triangle, and a short reading of where you landed."
    ],
    poles: {
      word: { name: "Word Sorcery" },
      mysticism: { name: "Mysticism" },
      clarity: { name: "Clarity" }
    },
    questions: [
      {
        text: "You have an idea you want to tell a friend. What do you do first?",
        answers: [
          {
            text: "I say it in one plain sentence and check if I still believe it.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I search for the exact words so the fine points don't get lost.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I sit with it until it feels steady. Talking too soon would miss it.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I write a plain sentence, keep one careful word, and leave out what I'm unsure of.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "A friend asks why you believe it.",
        answers: [
          {
            text: "I knew it before I had reasons. I can point to it, not prove it.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I point to the fact, definition, or step that actually supports it.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I give a reason, define a key word, and admit the part I only know firsthand.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "I start by unpacking a word. Confusion is often two meanings mixed together.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          }
        ]
      },
      {
        text: "You're reading something you can't restate in your own words.",
        answers: [
          {
            text: "I slow down and learn the terms. The hard wording may be doing real work.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I learn the words, notice what they stir, and still try to say it simply.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "Until I can say it in plain English, I don't yet know what it claimed.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "If it clicked even though I can't explain it, I'm willing to trust that.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          }
        ]
      },
      {
        text: "You need to explain an idea that people often oversimplify.",
        answers: [
          {
            text: "I define the word, say what noticing it is like, and offer a claim they could deny.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "I'd rather help them experience it. A definition isn't the same as meeting it.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I introduce the terms carefully, one at a time, so the idea keeps its shape.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I say what it is, give an example, and mention a case where it doesn't apply.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          }
        ]
      },
      {
        text: "Everyone in the conversation keeps nodding at a big, impressive word.",
        answers: [
          {
            text: "I set the word aside and say the plain thing I think they mean.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I leave it open. Pinning it down would lose what's true about it.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I keep the word, but I define it more tightly. The shine often hides a real difference.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I ask what would change if it were true, and what a simpler phrase would miss.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "You realize you were wrong. What usually went wrong?",
        answers: [
          {
            text: "I used one word for two different things and treated them as the same.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I claimed more than I could back up, or more loosely than the facts allowed.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "It could have been fuzzy wording, an unchecked hunch, or a claim that went too far.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "I was talking from a distance. I had words, but I hadn't really sat with the thing.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          }
        ]
      },
      {
        text: "A strong claim is spreading fast online, and people are repeating it with heat.",
        answers: [
          {
            text: "I listen for whether they've actually lived this, or are only repeating it.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I check whether the key words are being used in one consistent sense.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I ask what exactly they're claiming, and what would prove it wrong.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I want clear words, first-hand knowledge, and a plain claim I could test.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "Which of these, said honestly, would you trust the most?",
        answers: [
          {
            text: "\u201CHere's the claim in one sentence, the key distinction, and the part I know firsthand.\u201D",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "\u201CIt dropped below forty degrees. That's why the second batch failed. The rest was just color.\u201D",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "\u201CIf you'd been there, you'd already get it. A sentence would only pretend to carry it.\u201D",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "\u201COnce you split this word into two senses, the contradiction disappears. That's the real work.\u201D",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          }
        ]
      }
    ],
    archetypes: {
      word: {
        title: "The Verbal Architect",
        description: "You reach for careful language as a way of seeing. A clean distinction, a word used precisely, a sentence that keeps two ideas from blending: that's how a claim becomes exact enough to trust. The gift is fineness. The risk is building such an elaborate structure that it stands in for the thing it was meant to reach."
      },
      mysticism: {
        title: "The Direct Knower",
        description: "For you, the knowing that matters arrives before the argument, and words only partly capture it. Words can point or prepare, but they don't replace having actually met the thing. The gift is contact. The risk is a silence where a claim can hide from the question of what it really means."
      },
      clarity: {
        title: "The Plain Speaker",
        description: "You want the shortest sentence that still says the thing, and you want to know what would prove it wrong. Fancy wording and hard-to-explain insights both have to cash out before you'll rely on them. The gift is a claim someone else can repeat, check, and take back if needed. The risk is shaving off a real subtlety until what's left is true, but too thin."
      },
      "word+mysticism": {
        title: "The Oracular Stylist",
        description: "For you, careful and even unusual language can get closer to what won't sit still in plain words. You trust writing that can't be summarized, especially when its words were chosen with care. The gift is a voice that can approach what is hard to say. The risk is sounding so rich that a fair question looks like a failure to listen."
      },
      "word+clarity": {
        title: "The Exacting Stylist",
        description: "You treat precision as both a thinking habit and a writing habit. You'll keep a difficult word when it makes a claim sharper, and you still expect that claim to hold up in everyday language. The gift is elegance that can be checked. The risk is defining something to death when one example would have settled it."
      },
      "mysticism+clarity": {
        title: "The Lucid Witness",
        description: "You trust what you know from direct experience, and you still try to leave a sentence a stranger could use. Seeing comes first. Saying it plainly is both a courtesy and a test. The gift is experience that has agreed to be spoken simply. The risk is a clean sentence leaning on a feeling you haven't shown anyone how to share."
      },
      center: {
        title: "The Interpreter",
        description: "You don't marry one way of holding a claim. You'll invent a careful term when two things are being mixed up, honor a knowing that isn't in words yet, and still ask for a sentence that says what's actually being claimed. The gift is range. The risk is standing so evenly among the three that you hesitate to make a claim of your own."
      }
    }
  };

  root.QUIZ_DATA = data;
  if (typeof module === "object" && module.exports && typeof window === "undefined") {
    module.exports = data;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
