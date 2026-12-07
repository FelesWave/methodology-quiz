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
      "This is a short compass for a habit most of us leave unexamined: how we justify a claim, and how we put it into words.",
      "Word Sorcery trusts elaborate language — distinctions, terms, and sentences built with care — to make a thought exact. Mysticism trusts a knowing that arrives before words and is never fully captured by them. Clarity trusts the smallest sentence that still says the thing, and wants to know what would count against it.",
      "Eight questions. No grade. At the end, a point inside a triangle, and a short reading of where your answers sit."
    ],
    poles: {
      word: { name: "Word Sorcery" },
      mysticism: { name: "Mysticism" },
      clarity: { name: "Clarity" }
    },
    questions: [
      {
        text: "A thought you trust has arrived. What do you do before you offer it to anyone else?",
        answers: [
          {
            text: "I try to say it in one ordinary sentence, then I ask whether I still believe that sentence.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I look for language exact enough to keep its distinctions. A plainer telling would sand them off.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I wait until the sense of it is steady. Speaking sooner would describe a room I have not yet entered.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I write a plain sentence, keep one term that sentence still needs, and leave unsaid the part I have not earned.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "Someone asks you why you believe it.",
        answers: [
          {
            text: "The belief came before my reasons. I can point toward it. I cannot start from an argument.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I give the observation, the definition, or the step that is actually holding the weight.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I give a reason, name the word I am using strictly, and admit what I know only by having stayed with it.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "I begin by taking a word apart. Most doubts are two meanings wearing one coat.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          }
        ]
      },
      {
        text: "You come upon a passage you cannot paraphrase.",
        answers: [
          {
            text: "If the terms are doing real work, the difficulty is a kind of care. I slow down and learn them.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I learn what its words mean, notice what they awaken, and still ask for a sentence I could say without them.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "Until I can state the claim without its costume, I do not yet know what was claimed.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "If it produces a recognition I cannot translate, I am willing to trust the recognition.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          }
        ]
      },
      {
        text: "You have to introduce an idea that is easy to flatten.",
        answers: [
          {
            text: "I define the term, say what it is like to notice the thing itself, and offer one sentence a listener could deny.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "I would rather arrange for them to meet it. A definition hands over a picture of the meeting, which is a different object.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I introduce its terms in order, each bounded before it is used, so what they inherit is a structure and not a slogan.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I say what it is, give one example, and name a nearby case where it does not apply.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          }
        ]
      },
      {
        text: "A word in the room has become impressive. People nod when it is said.",
        answers: [
          {
            text: "I set it aside and say the plain thing I think it was standing in for.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I let it stay large. Pinning it would lose the openness that makes it true.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I keep it, and I give it a stricter sense. The glow often means a distinction is nearby.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I ask what would change if it applied, what a shorter phrase would miss, and whether I can show either.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "You find that you were wrong. What failed, chiefly?",
        answers: [
          {
            text: "A coarse word covered two things, and I acted as if they were one.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I asserted more than I could check, or more loosely than the evidence deserved.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I cannot yet separate the overbuilt phrase, the unexamined sense, and the sentence that outran what I knew.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "I was talking from a distance. I had phrases where I needed contact with the thing.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          }
        ]
      },
      {
        text: "A claim is spreading quickly, and it is being repeated with heat.",
        answers: [
          {
            text: "I listen for whether the speaker has met what they are naming, or has only heard it described.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I ask which vocabulary it depends on, and whether those words are still being used in one sense.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I ask what, exactly, is being asserted, and what observation would count against it.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I want stable terms, real acquaintance, and a plain version that could be tested. I do not trade one of these away.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "Which of these, said in earnest, are you most willing to rely on?",
        answers: [
          {
            text: "\u201CHere is the claim in one sentence, here is the distinction it depends on, and here is the part I know because I was there.\u201D",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "\u201CThe temperature fell below forty degrees. That is why the second batch failed. The rest was illustration.\u201D",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "\u201CIf you have stood where I stood, you have it already. A sentence would only pretend to carry it.\u201D",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "\u201CSeparate inherence from attribution and the contradiction disappears. The work is drawing that distinction cleanly.\u201D",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          }
        ]
      }
    ],
    archetypes: {
      word: {
        title: "The Verbal Architect",
        description: "You reach for elaborated language as a way of seeing. A distinction drawn cleanly, a term kept under discipline, a sentence that holds two ideas apart: this is how a claim becomes exact enough to trust. The gift is fineness. The risk is a scaffolding so complete that it stands in for the thing it was built to reach."
      },
      mysticism: {
        title: "The Direct Knower",
        description: "You treat the decisive kind of knowing as something that arrives before argument, and is only partly sayable. Words can point, prepare, or betray; they do not replace having met the thing. The gift is contact. The risk is a silence where a claim can hide from the question of what it means."
      },
      clarity: {
        title: "The Plain Speaker",
        description: "You want the smallest sentence that still says the thing, and you want to know what would count against it. Ornament and the ineffable both have to cash out before you will lean on them. The gift is a claim someone else can repeat, check, and if needed withdraw. The risk is shaving off a real subtlety until what remains is true and too thin."
      },
      "word+mysticism": {
        title: "The Oracular Stylist",
        description: "For you, more careful and even stranger language can come closer to what refuses to be plain. You trust the passage that cannot be summarized, especially when its terms have been built with attention. The gift is a voice that can approach the unsayable. The risk is splendour that treats a question as a failure to listen."
      },
      "word+clarity": {
        title: "The Exacting Stylist",
        description: "You believe precision is both a logical and a literary duty. You will keep a difficult term when it makes a claim sharper, and you still expect that claim to survive in ordinary words. The gift is elegance that can be checked. The risk is defining, past the point of need, what a single example would have settled."
      },
      "mysticism+clarity": {
        title: "The Lucid Witness",
        description: "You trust what is known by acquaintance, and you still try to leave a sentence a stranger could use. Seeing comes first. Saying is the courtesy you pay it, and the test. The gift is experience that has agreed to be spoken plainly. The risk is a clean sentence leaning on a vision you have not shown anyone how to share."
      },
      center: {
        title: "The Interpreter",
        description: "You do not marry one way of holding a claim. You will build a term when two things are being confused, honor a knowing that is not yet in words, and still ask for a sentence that says what is actually being asserted. The gift is range. The risk is standing so evenly among the three that you hesitate to stake a claim of your own."
      }
    }
  };

  root.QUIZ_DATA = data;
  if (typeof module === "object" && module.exports && typeof window === "undefined") {
    module.exports = data;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
