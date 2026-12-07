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
    kicker: "A short quiz",
    lede: "How you back up what you believe, and how you say it.",
    intro: [
      "This short quiz is about how you back up what you believe, and how you put it into words.",
      "Word Sorcery means you trust precise, careful language to make an idea exact. Mysticism means you trust a gut feeling or direct experience, even when words can't fully explain it. Clarity means you trust the simplest sentence that still tells the truth, and you want to know what would prove it wrong.",
      "Eight questions. There is no grade. At the end you will see a point on a triangle and a short result."
    ],
    poles: {
      word: { name: "Word Sorcery" },
      mysticism: { name: "Mysticism" },
      clarity: { name: "Clarity" }
    },
    questions: [
      {
        text: "You want to explain a new idea to a friend.",
        answers: [
          {
            text: "I say it in one simple sentence.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I define the key words carefully first.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I trust my gut feeling even if I can't explain why.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I wait until I can say it clearly and precisely.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "A friend asks why you believe something.",
        answers: [
          {
            text: "I just know it, even if I can't explain why.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I point to the evidence that supports it.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I explain my reasons and also what I know from experience.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "I start by defining the words I'm using.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          }
        ]
      },
      {
        text: "You're reading something you can't say in your own words.",
        answers: [
          {
            text: "I take time to learn the exact terms being used.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I learn the terms, then try to say the idea simply.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "I only understand it once I can say it simply.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I can understand it without being able to explain it.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          }
        ]
      },
      {
        text: "You have to explain a tricky idea to someone.",
        answers: [
          {
            text: "I give a clear explanation that still uses careful wording.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "Some things you understand by experiencing them, not by explaining them.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I define each key word carefully before I use it.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I say what it is and give a simple example.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          }
        ]
      },
      {
        text: "Someone uses a fancy word, and everyone nods along.",
        answers: [
          {
            text: "I say the same thing in simple words instead.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I don't define it. Some meanings are hard to put into words.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I keep the word, and I define it carefully.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I check what the word means, and I look for simpler wording.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "When you find out you were wrong, what usually caused it?",
        answers: [
          {
            text: "I used the same word for two different things.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I said more than the facts could support.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I wasn't careful enough about what I said and what I knew.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "I talked about it without really understanding it myself.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          }
        ]
      },
      {
        text: "You see a bold claim spreading quickly online.",
        answers: [
          {
            text: "I want to know if they experienced it themselves.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I check whether the key words all mean the same thing.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I ask what they actually mean and how to test it.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I want a clear, testable claim from someone who really knows.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "Which of these statements would you trust the most?",
        answers: [
          {
            text: "\u201CI can say this clearly and precisely, from my own experience.\u201D",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "\u201CIt dropped below forty degrees. That's why the second batch failed.\u201D",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "\u201CYou would understand this by being there, not from an explanation.\u201D",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "\u201COnce you define the key words carefully, the conflict goes away.\u201D",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          }
        ]
      }
    ],
    archetypes: {
      word: {
        title: "The Verbal Architect",
        description: "You trust careful, precise language to make an idea exact. You define key words and keep different ideas from getting mixed up. That is how you make a claim you can trust. Your strength is precision. The risk is spending so much time on wording that you lose track of the actual idea."
      },
      mysticism: {
        title: "The Direct Knower",
        description: "You trust what you know from experience or gut feeling, even before you have an argument for it. Words can help, but they can't replace experiencing something yourself. Your strength is trusting direct experience. The risk is that you may believe something you cannot explain or check."
      },
      clarity: {
        title: "The Plain Speaker",
        description: "You want the simplest sentence that still tells the truth. You also want to know what would prove it wrong. You won't rely on fancy wording or unexplained feelings until they can be said clearly. Your strength is a claim other people can repeat, check, and take back if needed. The risk is leaving out an important detail just to keep things simple."
      },
      "word+mysticism": {
        title: "The Oracular Stylist",
        description: "You think careful, even unusual wording can express ideas that are hard to say simply. You trust writing that is hard to summarize, especially when the words were chosen carefully. Your strength is finding words for things that are hard to explain. The risk is using language that is so unusual that people can't question it clearly."
      },
      "word+clarity": {
        title: "The Exacting Stylist",
        description: "You care about being precise when you think and when you write. You will keep a difficult word if it makes a claim more exact. You still expect that claim to make sense in everyday language. Your strength is careful wording that other people can still check. The risk is over-defining something when one clear example would have been enough."
      },
      "mysticism+clarity": {
        title: "The Lucid Witness",
        description: "You trust what you know from direct experience, and you still try to say it in a sentence a stranger could use. Experience comes first. Saying it plainly is how you check it and how you share it. Your strength is putting real experience into simple words. The risk is a simple sentence that depends on a feeling other people can't check."
      },
      center: {
        title: "The Interpreter",
        description: "You don't stick to only one way of supporting a claim. Sometimes you define words carefully. Sometimes you trust experience or a gut feeling. You still want a simple sentence that says what you actually mean. Your strength is being able to use all three approaches. The risk is balancing them so evenly that you never take a clear position."
      }
    }
  };

  root.QUIZ_DATA = data;
  if (typeof module === "object" && module.exports && typeof window === "undefined") {
    module.exports = data;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
