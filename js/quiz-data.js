/* Word Sorcery · Mysticism · Clarity
   Edit the quiz here. There is no build step.

   Each answer carries weights for three poles: word, mysticism, clarity.
   Use non-negative numbers. They do not need to add up to any fixed total.
   The result is each pole's share of the weight collected across the answers in the chosen length.

   A pure pull puts weight on one pole and zero on the others:
     { word: 3, mysticism: 0, clarity: 0 }
   An even pull uses the same positive number on all three:
     { word: 1, mysticism: 1, clarity: 1 }

   The share link stores a length code and the chosen answer index on each
   question, counting from zero: #r=s.0,2,1,3,0,2,1,3 (short), #r=m.... (standard),
   or #r=l.... (long). An older link with eight indexes and no prefix, such as
   #r=0,2,1,3,0,2,1,3, still opens the short quiz.
   Archetype texts live at the bottom of this file, under the same keys the
   scorer produces: word, mysticism, clarity, word+mysticism, word+clarity,
   mysticism+clarity, and center.
*/
(function (root) {
  var data = {
    title: "Word Sorcery · Mysticism · Clarity",
    kicker: "A quiz",
    lede: "How you back up what you believe, and how you say it.",
    intro: [
      "This quiz is about how you back up what you believe, and how you put it into words.",
      "Word Sorcery means you trust precise, careful language to make an idea exact. Mysticism means you trust a gut feeling or direct experience, even when words can't fully explain it. Clarity means you trust the simplest sentence that still tells the truth, and you want to know what would prove it wrong.",
      "There is no grade. At the end you will see a point on a triangle and a short result."
    ],
    lengths: [
      { id: "s", name: "Short", count: 8 },
      { id: "m", name: "Standard", count: 16 },
      { id: "l", name: "Long", count: 24 }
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

      ,
      {
        text: "You are writing about a complicated topic.",
        answers: [
          {
            text: "I look for the simplest way to say it truthfully.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I choose my words carefully so the meaning stays exact.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I try to describe what it is like from experience.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I write it clearly, and I am careful about the wording.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "Someone disagrees with you.",
        answers: [
          {
            text: "I ask whether they have experienced the same thing.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I ask what evidence would change either of our minds.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I check whether we are using the same words differently.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I try to find clear wording we can both understand.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "You have to teach an idea to a group.",
        answers: [
          {
            text: "I define the important terms before I go further.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I explain it in plain words, with care for the details.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          },
          {
            text: "I give a simple explanation and a clear example.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I try to help them experience it for themselves.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          }
        ]
      },
      {
        text: "Something you read feels important, but you can't explain why.",
        answers: [
          {
            text: "I trust that feeling, even if I can't explain it yet.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I wait until I can say clearly what it means.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I study the wording to see exactly what it says.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I pay attention to the feeling and try to say it clearly.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "You're deciding whether to change your mind.",
        answers: [
          {
            text: "I look at the facts and see if they still support me.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I notice whether it still feels true to my experience.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I check whether I was mixing up two different meanings.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I look again at the facts and at what I know.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "A friend uses a word you don't know.",
        answers: [
          {
            text: "I ask them to define exactly what they mean by it.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I ask them to say it in simpler words.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I try to sense the meaning from how they use it.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I ask what it means and listen to how they use it.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "You need to summarize a long argument.",
        answers: [
          {
            text: "I state the main claim in one plain sentence.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I keep the key terms so the meanings stay distinct.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I keep the part that is hard to put into words.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I shorten it carefully, in plain and precise words.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "You think two people are not talking about the same thing.",
        answers: [
          {
            text: "I check if they are using the same word differently.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I restate each person's point in simple words.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I ask what each person has actually experienced.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I try to make the wording clear for both of them.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "You react strongly to an idea before you can explain why.",
        answers: [
          {
            text: "I take that reaction seriously, even before I can explain it.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I wait until I can say clearly what I think.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I try to name exactly what I am reacting to.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I notice the reaction and try to put it into words.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "Someone asks you to get to the point.",
        answers: [
          {
            text: "I give them the main claim in one sentence.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I start by defining the key terms.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I say a short version may leave out too much.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I give a short version that still uses careful wording.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "You're checking whether a claim is true.",
        answers: [
          {
            text: "I look for facts that would prove it right or wrong.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I make sure the key words have a clear, consistent meaning.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I ask whether it matches what I have experienced.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I want a clearly worded claim I can check against experience.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "Two people use the same word, and you think they mean different things.",
        answers: [
          {
            text: "I ask each person to define the word carefully.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I ask each of them to give a simple example.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I listen for the experience behind what each person is saying.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I try to get a clear and exact sense of each meaning.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "A friend asks for advice about a hard decision.",
        answers: [
          {
            text: "I ask what their gut feeling is and take it seriously.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I help them state the options clearly and check the facts.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I help them define the key words they are using.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I help them say it clearly, without ignoring what they feel.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "Something feels off, but you can't explain why.",
        answers: [
          {
            text: "I trust that feeling and try to learn more from it.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I don't treat it as settled until I can say why.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I try to describe more precisely what feels off.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I take the feeling seriously and try to describe it clearly.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "Someone in a discussion asks you to define a key word.",
        answers: [
          {
            text: "I give a careful, exact definition before I go on.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I give a simple definition and an example.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I describe the experience the word is pointing to.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I define it simply and carefully.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      },
      {
        text: "You look back at something you used to believe.",
        answers: [
          {
            text: "I can see where the evidence was weaker than I thought.",
            weights: { word: 0, mysticism: 0, clarity: 3 }
          },
          {
            text: "I can see that I was using a word too loosely.",
            weights: { word: 3, mysticism: 0, clarity: 0 }
          },
          {
            text: "I can see that I didn't really understand it from experience.",
            weights: { word: 0, mysticism: 3, clarity: 0 }
          },
          {
            text: "I can see more clearly what I got wrong, and why.",
            weights: { word: 1, mysticism: 1, clarity: 1 }
          }
        ]
      }    ],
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
