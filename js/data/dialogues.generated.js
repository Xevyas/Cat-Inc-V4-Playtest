(function(root) {
  "use strict";
  const CatInc = root.CatInc = root.CatInc || {};
  CatInc.data = CatInc.data || {};
  function deepFreeze(value) {
    if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
    Object.keys(value).forEach(function(key) { deepFreeze(value[key]); });
    return Object.freeze(value);
  }
  CatInc.data.dialogueCatalog = deepFreeze({
  "schemaVersion": 1,
  "characters": {
    "bernard": {
      "id": "bernardo",
      "name": "Bernardo",
      "side": "left",
      "portrait": "img/Cat faces/Bernardo.png",
      "speakerKey": "bernard"
    },
    "mochi": {
      "id": "mochi",
      "name": "Mochi",
      "side": "right",
      "portrait": "img/Cat faces/mochi-v2.png",
      "speakerKey": "mochi"
    },
    "luna": {
      "id": "luna",
      "name": "Luna",
      "side": "right",
      "portrait": "img/Cat faces/luna-v2.png",
      "speakerKey": "luna"
    },
    "cannelle": {
      "id": "cannelle",
      "name": "Cannelle",
      "side": "right",
      "portrait": "img/Cat faces/cannelle-3.png",
      "speakerKey": "cannelle"
    },
    "naya": {
      "id": "naya",
      "name": "Naya",
      "side": "right",
      "portrait": "img/Cat faces/naya.png",
      "speakerKey": "naya"
    },
    "incrementor": {
      "id": "incrementor",
      "name": "The Greatest Incrementor",
      "side": "right",
      "portrait": "img/Cat faces/the-greatest-incrementor.png",
      "speakerKey": "incrementor"
    },
    "incrementorAmused": {
      "id": "incrementor",
      "name": "The Greatest Incrementor",
      "side": "right",
      "portrait": "img/Cat faces/the-greatest-incrementor-amused.png",
      "speakerKey": "incrementorAmused"
    },
    "incrementorLaugh": {
      "id": "incrementor",
      "name": "The Greatest Incrementor",
      "side": "right",
      "portrait": "img/Cat faces/the-greatest-incrementor-laugh.png",
      "speakerKey": "incrementorLaugh"
    },
    "explorator": {
      "id": "explorator",
      "name": "Explorator",
      "side": "right",
      "initials": "E",
      "speakerKey": "explorator"
    },
    "enfant": {
      "id": "kid",
      "name": "Kid",
      "side": "right",
      "initials": "K",
      "speakerKey": "enfant"
    },
    "maman": {
      "id": "mother",
      "name": "Mom",
      "side": "right",
      "initials": "M",
      "speakerKey": "maman"
    },
    "mere": {
      "id": "mother",
      "name": "Mother",
      "side": "right",
      "initials": "M",
      "speakerKey": "mere"
    },
    "bramble": {
      "id": "bramble",
      "name": "Bramble",
      "side": "right",
      "portrait": "img/Cat faces/bramble.png",
      "speakerKey": "bramble"
    },
    "bernardPresetAngry": {
      "id": "bernardo",
      "name": "Bernardo · Angry",
      "side": "left",
      "portrait": "img/Cat faces/Presets/cat-faces-bernardo/angry.png",
      "speakerKey": "bernard",
      "presetId": "angry",
      "presetRevision": 1
    },
    "bernardPresetHappy": {
      "id": "bernardo",
      "name": "Bernardo · Happy",
      "side": "left",
      "portrait": "img/Cat faces/Presets/cat-faces-bernardo/happy.png",
      "speakerKey": "bernard",
      "presetId": "happy",
      "presetRevision": 1
    },
    "bernardPresetSleepy": {
      "id": "bernardo",
      "name": "Bernardo · Sleepy",
      "side": "left",
      "portrait": "img/Cat faces/Presets/cat-faces-bernardo/sleepy.png",
      "speakerKey": "bernard",
      "presetId": "sleepy",
      "presetRevision": 1
    },
    "mochiPresetShocked": {
      "id": "mochi",
      "name": "Mochi · Shocked",
      "side": "right",
      "portrait": "img/Cat faces/Presets/cat-faces-mochi-v2/shocked.png",
      "speakerKey": "mochi",
      "presetId": "shocked",
      "presetRevision": 2
    },
    "mochiPresetAngry": {
      "id": "mochi",
      "name": "Mochi · angry",
      "side": "right",
      "portrait": "img/Cat faces/Presets/cat-faces-mochi-v2/angry.png",
      "speakerKey": "mochi",
      "presetId": "angry",
      "presetRevision": 1
    },
    "mochiPresetSleep": {
      "id": "mochi",
      "name": "Mochi · Sleep",
      "side": "right",
      "portrait": "img/Cat faces/Presets/cat-faces-mochi-v2/sleep.png",
      "speakerKey": "mochi",
      "presetId": "sleep",
      "presetRevision": 1
    },
    "lunaPresetShocked": {
      "id": "luna",
      "name": "Luna · shocked",
      "side": "right",
      "portrait": "img/Cat faces/Presets/cat-faces-luna-v2/shocked.png",
      "speakerKey": "luna",
      "presetId": "shocked",
      "presetRevision": 1
    },
    "lunaPresetSleep": {
      "id": "luna",
      "name": "Luna · Sleep",
      "side": "right",
      "portrait": "img/Cat faces/Presets/cat-faces-luna-v2/sleep.png",
      "speakerKey": "luna",
      "presetId": "sleep",
      "presetRevision": 1
    },
    "incrementorPresetAmusedMockery": {
      "id": "incrementor",
      "name": "The Greatest Incrementor · Amused / Mockery",
      "side": "right",
      "portrait": "img/Cat faces/Presets/cat-faces-the-greatest-incrementor/amused-mockery.png",
      "speakerKey": "incrementor",
      "presetId": "amused-mockery",
      "presetRevision": 1
    },
    "incrementorPresetLaughExit": {
      "id": "incrementor",
      "name": "The Greatest Incrementor · Laugh / Exit",
      "side": "right",
      "portrait": "img/Cat faces/Presets/cat-faces-the-greatest-incrementor/laugh-exit.png",
      "speakerKey": "incrementor",
      "presetId": "laugh-exit",
      "presetRevision": 1
    }
  },
  "quickDialogues": [
    {
      "id": "sawmillRepaired",
      "text": "The Sawmill is ready. Cats can now produce Cardboard Planks in Work."
    },
    {
      "id": "firstPlank",
      "text": "Good. The Sawmill works, and we finally have a proper building material."
    },
    {
      "id": "firstBox",
      "text": "We’ll run out of room quickly. I can see another structure farther into the garden that could be useful. Let’s clear a path to it first. We can deal with the rest of the junk later.\nI can also boost workers on camp construction now."
    },
    {
      "id": "firstGroundReward",
      "text": "Some junk may hide useful resources. Tap the resource on the ground to collect it."
    },
    {
      "id": "catchenRepaired",
      "text": "The Catchen is usable again. The others can start preparing Catnip Salad."
    },
    {
      "id": "workerLevelTwo",
      "text": "A stronger worker can clear the flowering bushes blocking the deeper garden."
    },
    {
      "id": "pawsonryRepaired",
      "text": "The Pawsonry is ready. We can finally turn gathered pebbles into proper bricks."
    },
    {
      "id": "storageFull",
      "text": "Our material piles are full. Build a Small Storage Shed and we can store 10 more units of every regular resource."
    },
    {
      "id": "catchenTierTwo",
      "text": "The Fishing Guide is useful, but Grilled Anchovy needs a Tier 2 Catchen first."
    },
    {
      "id": "pawsonryTierTwo",
      "text": "The Stone Guide opens stronger masonry. Upgrade the Pawsonry to Tier 2 before producing Rock Bricks."
    },
    {
      "id": "woodCathouseUnlocked",
      "text": "Now that's real wood. We can finally build a proper Wood Cathouse. Check Houses in the Camp."
    },
    {
      "id": "hollowTreeDefeat",
      "text": "Let's train our Fighter to Combat Level 5, craft daggers at the Forge and leather protection at the Tannery, then equip both in Gang."
    },
    {
      "id": "whiskerOfWisdom",
      "text": "Our new Fighter inspired the whole gang. Everything they learned at the Camp took the shape of Whiskers of Wisdom. Give them to the other Cats like food, and they'll grow stronger."
    }
  ],
  "purrsuasion": {
    "genericPool": [
      {
        "id": "food",
        "visitorLines": [
          "Will there be enough food for one more Cat?"
        ],
        "replies": {
          "good": "We plan our stores carefully, and useful paws are always welcome.",
          "neutral": "We usually find something by supper.",
          "bad": "Catch your own and we won't have a problem."
        }
      },
      {
        "id": "food-low-stores",
        "visitorLines": [
          "What happens if the food stores start running low?"
        ],
        "replies": {
          "good": "We share what we have and make sure nobody gets left hungry.",
          "neutral": "We improvise. Cats are pretty good at that.",
          "bad": "Then you had better get to the bowl before everyone else."
        }
      },
      {
        "id": "food-self-sufficient",
        "visitorLines": [
          "Am I expected to find every meal myself?"
        ],
        "replies": {
          "good": "Everyone helps differently. Feeding the Gang is something we handle together.",
          "neutral": "Not every meal. Probably.",
          "bad": "If you're hungry enough, you'll figure something out."
        }
      },
      {
        "id": "shelter",
        "visitorLines": [
          "Is there a warm, dry place to sleep?"
        ],
        "replies": {
          "good": "We build shelter together, and every Cat gets a safe bed.",
          "neutral": "Most nights are comfortable enough.",
          "bad": "You look fluffy. You'll manage."
        }
      },
      {
        "id": "shelter-new-arrival",
        "visitorLines": [
          "Where does a new Cat sleep when they first arrive?"
        ],
        "replies": {
          "good": "We make room first. Nobody joins the Gang just to sleep in the rain.",
          "neutral": "We'll find you a corner somewhere.",
          "bad": "First empty box you see is yours."
        }
      },
      {
        "id": "shelter-bad-weather",
        "visitorLines": [
          "What happens when the weather gets really bad?"
        ],
        "replies": {
          "good": "That's why we keep improving the shelters before we need them.",
          "neutral": "We squeeze together until it passes.",
          "bad": "Try standing under a bigger Cat."
        }
      },
      {
        "id": "safety",
        "visitorLines": [
          "How safe is this camp, really?"
        ],
        "replies": {
          "good": "We watch each other's backs and improve our defenses together.",
          "neutral": "It is quieter here than on the street.",
          "bad": "Stay behind someone braver."
        }
      },
      {
        "id": "safety-trouble",
        "visitorLines": [
          "What happens if trouble finds the camp?"
        ],
        "replies": {
          "good": "We deal with it together. Nobody here has to face danger alone.",
          "neutral": "Usually Bernardo has a plan.",
          "bad": "Run faster than the Cat next to you."
        }
      },
      {
        "id": "safety-night-watch",
        "visitorLines": [
          "Does anyone keep watch while the others sleep?"
        ],
        "replies": {
          "good": "We take the camp's safety seriously, even when most of us are resting.",
          "neutral": "Someone is usually awake.",
          "bad": "If something happens, the screaming will wake us."
        }
      },
      {
        "id": "comfort",
        "visitorLines": [
          "Is there anywhere comfortable to rest?"
        ],
        "replies": {
          "good": "Rest matters. We make room for every Cat to recover.",
          "neutral": "There are a few decent corners.",
          "bad": "Comfort makes Cats soft."
        }
      },
      {
        "id": "comfort-peace-quiet",
        "visitorLines": [
          "Do Cats here ever get some peace and quiet?"
        ],
        "replies": {
          "good": "Of course. A good camp needs places to work and places to switch off.",
          "neutral": "When Mochi is asleep, mostly.",
          "bad": "You'll get plenty of quiet when everyone else is working."
        }
      },
      {
        "id": "comfort-curl-up",
        "visitorLines": [
          "What if I just need a place to curl up for a while?"
        ],
        "replies": {
          "good": "Then curl up. Being part of the Gang doesn't mean being busy every second.",
          "neutral": "As long as you aren't in the way.",
          "bad": "Sleeping is what nights are for."
        }
      },
      {
        "id": "adventure",
        "visitorLines": [
          "Is life with your Gang ever exciting?"
        ],
        "replies": {
          "good": "We explore, build and protect a home of our own. No two days are alike.",
          "neutral": "Something unexpected happens now and then.",
          "bad": "If it gets boring, you can count the planks."
        }
      },
      {
        "id": "adventure-beyond-camp",
        "visitorLines": [
          "Do you actually explore beyond the camp?"
        ],
        "replies": {
          "good": "Absolutely. There's a whole neighbourhood out there we still know almost nothing about.",
          "neutral": "When we have a reason to.",
          "bad": "Why leave? Everything important should come to us."
        }
      },
      {
        "id": "adventure-new-place",
        "visitorLines": [
          "Will I ever get to discover somewhere new?"
        ],
        "replies": {
          "good": "If exploration is your thing, there will always be another place to investigate.",
          "neutral": "Maybe, once the chores are done.",
          "bad": "You can discover the storage shed first."
        }
      },
      {
        "id": "belonging",
        "visitorLines": [
          "Would I actually belong in your camp?"
        ],
        "replies": {
          "good": "Every Cat brings something different. We'll find the place where you shine.",
          "neutral": "There are plenty of Cats around, at least.",
          "bad": "Belonging is mostly a matter of looking busy."
        }
      },
      {
        "id": "belonging-new-outsider",
        "visitorLines": [
          "Do new Cats get treated like outsiders?"
        ],
        "replies": {
          "good": "Not for long. Once you're here, you're one of us.",
          "neutral": "People warm up eventually.",
          "bad": "Only until someone newer arrives."
        }
      },
      {
        "id": "belonging-knows-no-one",
        "visitorLines": [
          "What if I don't know anyone here?"
        ],
        "replies": {
          "good": "Then you'll know us soon enough. Nobody has to earn the right to be welcomed.",
          "neutral": "You'll meet everyone eventually.",
          "bad": "Names aren't really necessary."
        }
      },
      {
        "id": "usefulness",
        "visitorLines": [
          "What if I don't know how to help?"
        ],
        "replies": {
          "good": "We teach each other. Your strengths will reveal where you fit.",
          "neutral": "We can probably find you a task.",
          "bad": "Then try not to get in the way."
        }
      },
      {
        "id": "usefulness-strengths",
        "visitorLines": [
          "How would you even know what I'm good at?"
        ],
        "replies": {
          "good": "We give Cats the chance to try things and find the work that suits them.",
          "neutral": "We'll make an educated guess.",
          "bad": "We'll pick something and hope for the best."
        }
      },
      {
        "id": "usefulness-first-job",
        "visitorLines": [
          "What if I'm terrible at my first job?"
        ],
        "replies": {
          "good": "Then it was the wrong job, not the wrong Cat. We'll find a better fit.",
          "neutral": "You can probably improve with practice.",
          "bad": "Then we'll know what not to ask you to do."
        }
      },
      {
        "id": "facilities",
        "visitorLines": [
          "Does this camp have anything besides boxes?"
        ],
        "replies": {
          "good": "It grows every day: workshops, shelter and places built by Cats for Cats.",
          "neutral": "We have the basics and a few plans.",
          "bad": "A box is more than enough luxury."
        }
      },
      {
        "id": "facilities-workplaces",
        "visitorLines": [
          "Do you actually have proper places to work?"
        ],
        "replies": {
          "good": "Yes, and we're building more as the Gang learns new skills.",
          "neutral": "Some jobs have better setups than others.",
          "bad": "A flat bit of ground counts as a workplace."
        }
      },
      {
        "id": "facilities-built",
        "visitorLines": [
          "What kind of things have you built here?"
        ],
        "replies": {
          "good": "Homes, workshops, storage — and we're nowhere near finished.",
          "neutral": "Enough to get by.",
          "bad": "You'd be surprised what counts as a building around here."
        }
      },
      {
        "id": "trust",
        "visitorLines": [
          "How do I know your Gang keeps its promises?"
        ],
        "replies": {
          "good": "Judge us by what we build and how we care for every member.",
          "neutral": "You can stay cautious until you settle in.",
          "bad": "You don't. That's the exciting part."
        }
      },
      {
        "id": "trust-rules",
        "visitorLines": [
          "If I join, how do I know you won't change the rules later?"
        ],
        "replies": {
          "good": "Because the Gang only works if Cats can trust each other.",
          "neutral": "We try to keep things reasonable.",
          "bad": "Bernardo makes the rules. You'll keep up."
        }
      },
      {
        "id": "trust-let-down",
        "visitorLines": [
          "What happens if someone here lets me down?"
        ],
        "replies": {
          "good": "Then we deal with it openly. Trust matters too much to ignore problems.",
          "neutral": "Depends what they did.",
          "bad": "Remember it and get them back later."
        }
      },
      {
        "id": "freedom",
        "visitorLines": [
          "Would I still have space to be myself?"
        ],
        "replies": {
          "good": "Yes. We coordinate when it matters and respect each Cat's space.",
          "neutral": "Nobody watches you all the time.",
          "bad": "Freedom is scheduled after chores."
        }
      },
      {
        "id": "freedom-leaving-camp",
        "visitorLines": [
          "Do I have to ask permission every time I leave the camp?"
        ],
        "replies": {
          "good": "No. You're joining a Gang, not becoming somebody's property.",
          "neutral": "Just don't disappear for too long.",
          "bad": "Depends whether Bernardo notices."
        }
      },
      {
        "id": "freedom-choice",
        "visitorLines": [
          "Do I get any say in what I do here?"
        ],
        "replies": {
          "good": "Of course. Cats do their best work when the role actually suits them.",
          "neutral": "There is usually some choice.",
          "bad": "You get the job you're given."
        }
      },
      {
        "id": "contribution",
        "visitorLines": [
          "Will I have to work all day?"
        ],
        "replies": {
          "good": "Everyone contributes, but we share the load and rest together too.",
          "neutral": "There is work, but not every minute.",
          "bad": "Only until everything is finished. So, yes."
        }
      },
      {
        "id": "contribution-every-cat",
        "visitorLines": [
          "Is every Cat expected to help?"
        ],
        "replies": {
          "good": "Yes, in whatever way suits them best. Nobody has to carry the whole camp.",
          "neutral": "Most Cats do something useful.",
          "bad": "If you aren't working, someone will notice."
        }
      },
      {
        "id": "contribution-day-off",
        "visitorLines": [
          "What if I'm exhausted and need a day off?"
        ],
        "replies": {
          "good": "Then rest. A tired Cat isn't helping anyone by collapsing on the job.",
          "neutral": "As long as it doesn't happen too often.",
          "bad": "Sleep faster."
        }
      },
      {
        "id": "future",
        "visitorLines": [
          "Is this camp actually going somewhere?"
        ],
        "replies": {
          "good": "Absolutely. Every new paw helps turn this camp into a lasting home.",
          "neutral": "We have made some progress already.",
          "bad": "Ask again when the roof stops leaking."
        }
      },
      {
        "id": "future-vision",
        "visitorLines": [
          "What are you actually trying to build here?"
        ],
        "replies": {
          "good": "A place Cats can choose to call home, not just somewhere they happened to stop.",
          "neutral": "Something better than what we started with.",
          "bad": "A bigger camp, obviously."
        }
      },
      {
        "id": "future-months",
        "visitorLines": [
          "What will this place look like a few months from now?"
        ],
        "replies": {
          "good": "Safer, stronger and full of things we haven't even learned to build yet.",
          "neutral": "Hopefully a little less messy.",
          "bad": "If we're lucky, exactly the same but with more Cats."
        }
      }
    ],
    "recruitOverrides": {
      "11": [
        {
          "id": "cannelle-trade",
          "visitorLines": [
            "Does your Gang understand a fair trade?"
          ],
          "replies": {
            "good": "A fair deal makes both sides stronger. You'll have a real voice here.",
            "neutral": "We can discuss terms when you arrive.",
            "bad": "The best deal is doing what I say."
          }
        },
        {
          "id": "cannelle-ambition",
          "visitorLines": [
            "Is there room here for an ambitious Cat?"
          ],
          "replies": {
            "good": "Plenty. Build something valuable and the whole Gang will notice.",
            "neutral": "There are a few opportunities.",
            "bad": "Ambition is fine when it stays quiet."
          }
        },
        {
          "id": "cannelle-market",
          "visitorLines": [
            "Could this camp support a proper market someday?"
          ],
          "replies": {
            "good": "With the right Cat organizing it, absolutely.",
            "neutral": "Maybe, once the basics are handled.",
            "bad": "We already have boxes. What else would anyone buy?"
          }
        }
      ],
      "16": [
        {
          "id": "visitors",
          "visitorLines": [
            "What do you do when a Cat you don't know shows up at the camp?"
          ],
          "replies": {
            "good": "We make sure they're safe, fed, and give them a chance to introduce themselves.",
            "neutral": "Depends on the Cat, I suppose.",
            "bad": "We make sure they don't stay too long."
          }
        },
        {
          "id": "travelers",
          "visitorLines": [
            "Do Cats ever pass through here without planning to stay?"
          ],
          "replies": {
            "good": "Of course. They don't have to join the Gang to be welcome for a while.",
            "neutral": "Sometimes. We usually just let them do their thing.",
            "bad": "If they're not joining us, there's not much reason for them to be here."
          }
        },
        {
          "id": "place",
          "visitorLines": [
            "What makes a place feel like home to you?"
          ],
          "replies": {
            "good": "Good company, something to share, and knowing there's always a place for you.",
            "neutral": "A roof and enough food usually helps.",
            "bad": "As long as everyone stays out of my way, I'm happy."
          }
        }
      ]
    }
  },
  "scenes": [
    {
      "id": "ecran-story-cannelle-recruit",
      "name": "Cannelle's Proposition",
      "flag": "storyCannelleRecruitVue",
      "trigger": "Cannelle's successful eleventh-recruit confirmation closes.",
      "closeButton": {
        "label": "Build Cannelle's shop",
        "handler": "terminerStoryRecrutementCannelle()",
        "actionSummary": "Unlock the Market Stall in Camp Buildings."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "cannelle",
          "speakerName": "Cannelle",
          "portraitClass": "cannelle",
          "html": "So you're Bernardo. I've heard about this little operation."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "And you are?"
        },
        {
          "classes": [],
          "speakerClass": "cannelle",
          "speakerName": "Cannelle",
          "portraitClass": "cannelle",
          "html": "Cannelle. I travel, I trade, and I happen to have a few things a growing camp might find useful."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Useful things tend to interest me."
        },
        {
          "classes": [],
          "speakerClass": "cannelle",
          "speakerName": "Cannelle",
          "portraitClass": "cannelle",
          "html": "Good. But I'm not selling them out of the grass."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "What do you need?"
        },
        {
          "classes": [],
          "speakerClass": "cannelle",
          "speakerName": "Cannelle",
          "portraitClass": "cannelle",
          "html": "A proper Market Stall. Give me a counter, a roof and somewhere to display my stock, and then we can talk business."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Fine. Welcome to the gang, Cannelle."
        },
        {
          "classes": [],
          "speakerClass": "cannelle",
          "speakerName": "Cannelle",
          "portraitClass": "cannelle",
          "html": "Pleasure doing business with you. Soon, anyway."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Cat faces/cannelle-3.png",
        "alt": "Cannelle"
      }
    },
    {
      "id": "ecran-story-market-stall-complete",
      "name": "Cannelle Opens Shop",
      "flag": "storyMarketStallCompleteVue",
      "trigger": "The completed Market Stall construction is claimed.",
      "closeButton": {
        "label": "Show me your stock",
        "handler": "terminerStoryMarketStall()",
        "actionSummary": "Activate Cannelle's shop and show its stock."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "cannelle",
          "speakerName": "Cannelle",
          "portraitClass": "cannelle",
          "html": "Now this is more like it."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Satisfied?"
        },
        {
          "classes": [],
          "speakerClass": "cannelle",
          "speakerName": "Cannelle",
          "portraitClass": "cannelle",
          "html": "A roof, a counter and enough room for my stock. I'm ready to trade."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Show me what you've got."
        },
        {
          "classes": [],
          "speakerClass": "cannelle",
          "speakerName": "Cannelle",
          "portraitClass": "cannelle",
          "html": "Start with the blueprints, I think you'll like this one. And as a token of appreciation, here's a little gift for you."
        },
        {
          "classes": [],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "Old Radio obtained ! Look for it in the new Unique Items Camp menu"
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Buildings/Camp Runtime/market-stall/tier-1/revision-8/down.png",
        "alt": "market stall"
      }
    },
    {
      "id": "ecran-intro",
      "name": "Introduction",
      "flag": "introVue",
      "trigger": "New game, before the introduction has been completed.",
      "closeButton": {
        "label": "Start the adventure 🐾",
        "handler": "",
        "actionSummary": "Close the introduction, mark it viewed and start the first Cat capture."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "\u003cem\u003eMeooooww\u003c/em\u003e"
        },
        {
          "classes": [],
          "speakerClass": "enfant",
          "speakerName": "Kid",
          "portraitClass": "enfant",
          "html": "Mom, that cat has been watching us for ages. Can we keep him?"
        },
        {
          "classes": [],
          "speakerClass": "maman",
          "speakerName": "Mom",
          "portraitClass": "maman",
          "html": "We barely have time for ourselves, let alone a cat. Come help with the groceries."
        },
        {
          "classes": [],
          "speakerClass": "enfant",
          "speakerName": "Kid",
          "portraitClass": "enfant",
          "html": "Please, Mom, just look at him and tell me he does not need a home."
        },
        {
          "classes": [],
          "speakerClass": "maman",
          "speakerName": "Mom",
          "portraitClass": "maman",
          "html": "Fine, but you are feeding him."
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "\u003cem\u003eMeow.\u003c/em\u003e \u003cspan class=\"intro-traduit\"\u003e(Great, let's put an act so he'll think I didn't want to be caught)\u003c/span\u003e"
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Cat faces/Bernardo.png",
        "alt": "A child reaches toward Bernardo while their mother holds their hand."
      }
    },
    {
      "id": "ecran-story-1",
      "name": "Bernardo's plan begins",
      "flag": "story1Vue",
      "trigger": "The first Cat has joined the gang.",
      "closeButton": {
        "label": "Let's go get him!",
        "handler": "fermerStoryPrologue('ecran-story-1')",
        "actionSummary": "Close the dialogue and reveal the next prologue Cat target."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "enfant",
          "speakerName": "Kid",
          "portraitClass": "enfant",
          "html": "Got you! Welcome home, little guy, and enjoy having this whole garden to yourself."
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "\u003cem\u003eMeow.\u003c/em\u003e \u003cspan class=\"intro-traduit\"\u003e(We'll have shelter, plenty of space, and a helpful human, exactly as planned.)\u003c/span\u003e"
        },
        {
          "classes": [],
          "speakerClass": "enfant",
          "speakerName": "Kid",
          "portraitClass": "enfant",
          "html": "Wait, there is another cat down the street, and he looks lost!"
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "\u003cem\u003eMeow, meow.\u003c/em\u003e \u003cspan class=\"intro-traduit\"\u003e(You are right on time, Mochi, but try to look helpless rather than delighted.)\u003c/span\u003e"
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Cat faces/Bernardo.png",
        "alt": "Bernardo"
      }
    },
    {
      "id": "ecran-story-2",
      "name": "Mochi joins the gang",
      "flag": "story2Vue",
      "trigger": "The second Cat has joined the gang.",
      "closeButton": {
        "label": "One more can't hurt!",
        "handler": "fermerStoryPrologue('ecran-story-2')",
        "actionSummary": "Close the dialogue and reveal the next prologue Cat target."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "enfant",
          "speakerName": "Kid",
          "portraitClass": "enfant",
          "html": "I got him! We have two cats now, this is the best day ever !"
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "\u003cem\u003eMeow!\u003c/em\u003e \u003cspan class=\"intro-traduit\"\u003e(I knew your plan would work, Bernardo!)\u003c/span\u003e"
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "\u003cem\u003eMeow.\u003c/em\u003e \u003cspan class=\"intro-traduit\"\u003e(You played your part well, although the butterfly detour was unexpected.)\u003c/span\u003e"
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochiPresetAngry",
          "html": "\u003cem\u003eMeow.\u003c/em\u003e \u003cspan class=\"intro-traduit\"\u003e(I couldn't resist hunting that butterfly...)\u003c/span\u003e"
        },
        {
          "classes": [],
          "speakerClass": "enfant",
          "speakerName": "Kid",
          "portraitClass": "enfant",
          "html": "I saw another cat near the park earlier, and maybe she needs a home too."
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochiPresetShocked",
          "html": "\u003cem\u003eMeow?\u003c/em\u003e \u003cspan class=\"intro-traduit\"\u003e(Luna too? That means the whole gang will be together!)\u003c/span\u003e"
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "\u003cem\u003eMeow.\u003c/em\u003e \u003cspan class=\"intro-traduit\"\u003e(Exactly, and after one more rescue, we can finally begin.)\u003c/span\u003e"
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Cat faces/mochi-v2.png",
        "alt": "Portrait of Mochi."
      }
    },
    {
      "id": "ecran-story-3",
      "name": "The adventure begins",
      "flag": "story3Vue",
      "trigger": "The third Cat has joined the gang.",
      "closeButton": {
        "label": "Time to work!",
        "handler": "fermerStoryAdventure()",
        "actionSummary": "Close the prologue, unlock the Camp transition and open the Camp introduction."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "\u003cem\u003eMiaow ! \u003c/em\u003e (Ouch, that kid was brutal !)"
        },
        {
          "classes": [],
          "speakerClass": "enfant",
          "speakerName": "Kid",
          "portraitClass": "enfant",
          "html": "Catching three cats in one day has worn me out, I am going inside for a break. You will be fine out here!"
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "The door closes behind the Kid."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "It worked! Bernardo said we would all end up here."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Indeed, but that was the easy part."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "This garden is safe, sheltered, and full of useful things. We can turn it into a real home for every Cat who needs one."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "It is a good plan, although it will also take a great deal of work."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "Then tell us where to start."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "First, we inspect our new camp, so get on your paws, both of you."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Cat faces/luna-v2.png",
        "alt": "Bernardo addresses two other kittens in the garden."
      }
    },
    {
      "id": "ecran-story-camp-intro",
      "name": "A garden to rebuild",
      "flag": "storyCampIntroVue",
      "trigger": "The three-Cat prologue is complete and the starting Camp has not been inspected yet.",
      "closeButton": {
        "label": "Inspect the Sawmill",
        "handler": "terminerIntroCamp()",
        "actionSummary": "Mark the Camp introduction complete, open Camp and focus the Sawmill repair."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "This garden looked much tidier from the street."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "It also looked smaller, and we clearly have plenty to repair. \nThat old machine is a sawmill, which humans use to cut wood into planks."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Then it must be our first priority, it will probably help us building things. We just need to find what..."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "Can it make food?"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "No, unless you eat wood Mochi."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Mochi, help Luna inspect the damage while I decide what we should build first."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "You already have a list, don't you?"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "Of course I have, I just need to find where I put it..."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/interface/Camp.png",
        "alt": "Bernardo, Mochi and Luna inspect their cluttered new garden."
      }
    },
    {
      "id": "ecran-story-camp-full",
      "name": "Room for one more",
      "flag": "storyCampFullVue",
      "trigger": "The first attempt to welcome a waiting visitor while housing is full.",
      "closeButton": {
        "label": "Build more shelter",
        "handler": "fermerModal('ecran-story-camp-full')",
        "actionSummary": "Close the dialogue and return to the current screen."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "They made it! Why are they still waiting outside?"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Every dry spot under the porch is taken. We have nowhere safe for them to sleep."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochiPresetShocked",
          "html": "We cannot leave them out there."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "I have an idea! I mean... I found my list of things to build. We need shelters, and cardboard is the perfect material for advanced construction. I present to you... BOXES!"
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Buildings/Cardboard Box_Final.png",
        "alt": "box"
      }
    },
    {
      "id": "ecran-story-manual-focus",
      "name": "A Little Encouragement",
      "flag": "storyManualFocusVue",
      "trigger": "The first recruitment after the three-Cat prologue, or a loaded save with at least four Cats.",
      "closeButton": {
        "label": "Try Manual Focus",
        "handler": "ouvrirManualFocusDepuisStory()",
        "actionSummary": "Open Work and focus an active recipe so Manual Focus can be tried immediately."
      },
      "beats": [
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "The new recruit joins the others in the garden. Bernardo watches from his favorite spot."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "Our new companion really listened to you, Bernardo!"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "The right words can give a Cat the push they need. That is part of good leadership."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Especially when the leader finds a warm place to do it from."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "A good view helps me see who needs encouragement."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "Can I encourage everyone too?"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "You already yell about snacks every thirty seconds."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Timing matters. I can only encourage one Cat at a time, but they'll definitely be more productive."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "At least this plan makes your talking useful."
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "Manual Focus is now unlocked. Each click on an active Work phase or Camp task stores 0.8 seconds of ×2 speed, up to 30 seconds. Focusing another action resets the reserve."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Cat faces/Bernardo.png",
        "alt": "Portrait of Bernardo preparing to encourage the workers."
      }
    },
    {
      "id": "ecran-story-appeal",
      "name": "Appeal Unlock",
      "flag": "storyAppealVue",
      "trigger": "The seventh recruit joins and their success confirmation has closed.",
      "closeButton": {
        "label": "Let's improve the camp!",
        "handler": "terminerIntroAppeal()",
        "actionSummary": "Unlock Appeal, mark the introduction seen and return to the current screen."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Hmm...\nGetting cats to join us used to be pretty easy. A little food, a nice box... and boom, a new recruit."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "But lately, they seem a lot harder to impress. Maybe our glorious headquarters could use a little... improvement."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "If we make the camp nicer, more cats might actually want to live here. Let's work on our \u003cstrong\u003eAppeal\u003c/strong\u003e!"
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "Appeal unlocked!",
          "id": "story-appeal-unlock-copy"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Hey, we're not starting from nothing. That big old tree already makes the place pretty cozy. Now let's see how attractive we can make this camp."
        },
        {
          "classes": [],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "Decorations, Paths and Tier 2 for Cardboard Boxes and Storage Sheds Unlocked !"
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Cat faces/Bernardo.png",
        "alt": "Portrait of Bernardo presenting the Camp."
      }
    },
    {
      "id": "ecran-story-4",
      "name": "Our first creation",
      "flag": "story4Vue",
      "trigger": "The first Cardboard Box is completed. The current runtime records the story and uses a quick Camp dialogue instead of opening it automatically.",
      "closeButton": {
        "label": "Onwards!",
        "handler": "fermerModal('ecran-story-4')",
        "actionSummary": "Close the dialogue and return to the current screen."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "Our first invention is ready. It may be small, but it has solid walls, good corners, and a proper entrance."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "I can barely fit inside!"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Mochi, I already told you that eating snacks all day would catch up with you..."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "Don't be mean, Luna... I try my best, but Catnip is so good, and it's a vegetable!"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Focus, friends! Every new shelter lets us welcome another Cat. This box is only the beginning."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "The roof is leaning."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "The floor is at fault."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Buildings/Cardboard Box_Final.png",
        "alt": "Three kittens admire their first cardboard shelter."
      }
    },
    {
      "id": "ecran-story-greatest-incrementor-part-1",
      "name": "The Greatest Incrementor — Part 1",
      "flag": "storyGreatestIncrementorPart1Vue",
      "trigger": "The second Cardboard Box is completed and reveals the Incrementor Law.",
      "closeButton": {
        "label": "Find out more",
        "handler": "fermerModal('ecran-story-greatest-incrementor-part-1')",
        "actionSummary": "Close the dialogue and return to the current screen."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Wait. What just happened... Why our second box was harder to build ?"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Strange indeed, it's like some kind of magic forced our hands."
        },
        {
          "classes": [],
          "speakerClass": "incrementor",
          "speakerName": "The Greatest Incrementor",
          "portraitClass": "incrementorPresetAmusedMockery",
          "html": "Ah! It's time I introduce myself properly."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetAngry",
          "html": "Who are you, and why are you touching my construction plans?"
        },
        {
          "classes": [],
          "speakerClass": "incrementor",
          "speakerName": "The Greatest Incrementor",
          "portraitClass": "incrementor",
          "html": "I am the Greatest Incrementor. You should kneel before me, but let's skip that part for once. My power applies in all kingdoms, and yours in no exception."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "What do you mean your power? That explains nothing!"
        },
        {
          "classes": [],
          "speakerClass": "incrementor",
          "speakerName": "The Greatest Incrementor",
          "portraitClass": "incrementorPresetAmusedMockery",
          "html": "Let me be more precise, my Law applies in this world. And that is why each time you build, you must pay a little more in my honor."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetAngry",
          "html": "Then we will learn how your Law works and find a way around it."
        },
        {
          "classes": [],
          "speakerClass": "incrementor",
          "speakerName": "The Greatest Incrementor",
          "portraitClass": "incrementorPresetAmusedMockery",
          "html": "Please try. Watching tiny Cats challenge a god should be adorable."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "Can your Law make snacks cheaper?"
        },
        {
          "classes": [],
          "speakerClass": "incrementor",
          "speakerName": "The Greatest Incrementor",
          "portraitClass": "incrementorPresetLaughExit",
          "html": "Absolutely not!"
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "The white Cat vanishes in a burst of laughter."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "He wants us to feel powerless. I intend to disappoint him."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Good. I already dislike his laugh."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochiPresetAngry",
          "html": "I dislike his snack policy."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Cat faces/the-greatest-incrementor.png",
        "alt": "Portrait of The Greatest Incrementor."
      }
    },
    {
      "id": "ecran-story-basic-wood",
      "name": "Beyond Cardboard",
      "flag": "storyBasicWoodVue",
      "trigger": "The gang produces its tenth Cardboard Plank for the first time.",
      "closeButton": {
        "label": "Put that wood to work!",
        "handler": "fermerModal('ecran-story-basic-wood')",
        "actionSummary": "Close the dialogue and return to the current screen."
      },
      "beats": [
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "Mochi finds several logs stacked beneath an old shelter."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochiPresetShocked",
          "html": "Bernardo! The humans cut trees into pieces we can carry. That was very thoughtful of them."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "I don't think they prepared those logs for us Mochi, but good catch."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "They left good wood sitting in our garden. Not accepting such generosity would be rude."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "We are borrowing it, then?"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Until the humans ask for it back, which may be difficult once it becomes a house."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Cardboard gave us shelter. This wood can give us a real camp, but our Sawmill needs an upgrade before it can cut these logs."
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "Resources have multiple tiers. The Basic Wood Planks recipe is now available, but the current Sawmill cannot process it yet."
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "Upgrade the existing Sawmill to Tier 2 for 5 Cardboard Planks and 2 Pebble Bricks. Other Work buildings will follow the same rule when their Tier 2 recipes are discovered."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/resources/Basic Wood_Final.png",
        "alt": "A stack of sturdy Basic Wood logs."
      }
    },
    {
      "id": "ecran-story-first-expedition",
      "name": "Beyond the Fence",
      "flag": "storyFirstExpeditionVue",
      "trigger": "The repaired Operation Table is currently functional and this story has not been seen.",
      "closeButton": {
        "label": "Plan our first expedition!",
        "handler": "ouvrirPremiereExpeditionDepuisStory()",
        "actionSummary": "Open Explorations and guide Search our trash without starting it."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "There we go. The Operations Table is finally ready."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "It looks very official."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "It's a table."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "An extremely official table."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "From here, we can actually plan expeditions instead of wandering around and hoping we find something useful."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "So where do we go first?"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "The humans throw away useful things all the time."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "And food."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Mostly things that should not be food."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "Perfect. Then our first expedition is obvious."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "We'll search the trash around the house and see what we can bring back."
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "Exploration unlocked!"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "Let's plan our first expedition."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Cat faces/Bernardo.png",
        "alt": "Portrait of Bernardo planning the first expedition."
      }
    },
    {
      "id": "ecran-story-house-evacuation",
      "name": "They Built a Camp",
      "flag": "storyHouseEvacuationVue",
      "trigger": "The gang reaches fifteen Cats.",
      "closeButton": {
        "label": "Search the empty house!",
        "handler": "ouvrirMaisonDepuisStory()",
        "actionSummary": "Open Exploration and focus the newly available empty house."
      },
      "beats": [
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "The mother finally notices the busy camp through the kitchen window."
        },
        {
          "classes": [],
          "speakerClass": "mere",
          "speakerName": "Mother",
          "portraitClass": "mere",
          "html": "What happened to the garden?"
        },
        {
          "classes": [],
          "speakerClass": "enfant",
          "speakerName": "Kid",
          "portraitClass": "enfant",
          "html": "The cats have been busy. Look, they even built little houses!"
        },
        {
          "classes": [],
          "speakerClass": "mere",
          "speakerName": "Mother",
          "portraitClass": "mere",
          "html": "Cats normally don't build houses. Why are they carrying our tools?"
        },
        {
          "classes": [],
          "speakerClass": "enfant",
          "speakerName": "Kid",
          "portraitClass": "enfant",
          "html": "Maybe they are very clever cats. It is kind of cute."
        },
        {
          "classes": [],
          "speakerClass": "mere",
          "speakerName": "Mother",
          "portraitClass": "mere",
          "html": "There are fifteen organized cats in our garden. That's not cute but scary. Pack a bag we can't stay here."
        },
        {
          "classes": [],
          "speakerClass": "enfant",
          "speakerName": "Kid",
          "portraitClass": "enfant",
          "html": "Can Bernardo come with us?"
        },
        {
          "classes": [],
          "speakerClass": "mere",
          "speakerName": "Mother",
          "portraitClass": "mere",
          "html": "The one watching us from the roof? Absolutely not."
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "The humans rush into their car and drive away from the house."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochiPresetShocked",
          "html": "They left without saying goodbye. Did we do something wrong?"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "They finally noticed that we turned their garden into a starting society."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "They should have told us sooner. We could have shown them around."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "Their sudden departure leaves us responsible for an empty house full of useful human equipment."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "That is a very generous interpretation of events."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "We will inspect the house carefully and leave no obvious pawprints."
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "The house is finally empty. Search the house in the Explorations tab."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/interface/warning.png",
        "alt": "warning"
      }
    },
    {
      "id": "ecran-story-left-house",
      "name": "The Neighbors Are Leaving",
      "flag": "storyLeftHouseEvacuationVue",
      "trigger": "The gang reaches seventeen Cats.",
      "closeButton": {
        "label": "Search the left neighbor's house!",
        "handler": "ouvrirMaisonVoisineGaucheDepuisStory()",
        "actionSummary": "Open Exploration and focus the left neighbor's house."
      },
      "beats": [
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "The neighbors peek through their curtains as another shelter rises in the garden next door."
        },
        {
          "classes": [],
          "speakerClass": "mere",
          "speakerName": "Mother",
          "portraitClass": "mere",
          "html": "There are even more cats now. They have taken over the whole garden."
        },
        {
          "classes": [],
          "speakerClass": "mere",
          "speakerName": "Mother",
          "portraitClass": "mere",
          "html": "I am not waiting to see what they build next. Pack the car."
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "The neighbors leave in a hurry and forget to close a window."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "Another car is leaving. Do humans always move away when our camp improves?"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Only the observant ones."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "They have entrusted us with another unattended house. We must make sure nothing useful goes to waste."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "They ran away from us, Bernardo."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Yes, their trust is expressed in unusual ways."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/interface/warning.png",
        "alt": "warning"
      }
    },
    {
      "id": "ecran-story-right-house",
      "name": "The Other Neighbors Are Leaving",
      "flag": "storyRightHouseEvacuationVue",
      "trigger": "The gang reaches twenty Cats.",
      "closeButton": {
        "label": "See what changed next door!",
        "handler": "ouvrirScoutingVoisinDroitDepuisStory()",
        "actionSummary": "Open Exploration and focus the changed Scouting at the right neighbor's house."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "The neighbors on the right have left. Their property has gone completely quiet."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Then searching their trash the old way will not make much sense anymore."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "Exactly. A quiet property may attract small prey. We should scout the area differently."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/interface/warning.png",
        "alt": "dza"
      }
    },
    {
      "id": "ecran-story-6a",
      "name": "What's that thing?",
      "flag": "story6aVue",
      "trigger": "The School Guide is obtained for the first time.",
      "closeButton": {
        "label": "Have a read, Bernardo",
        "handler": "allerEtudierSchoolGuideDepuisStory()",
        "actionSummary": "Open Inventory, select the School Guide and focus its Study action."
      },
      "beats": [
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "The squad returns from the trash run with a dusty book."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochiPresetShocked",
          "html": "A flat square thing that smells like dust and humans was found in expedition."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "That is a book. Humans store knowledge inside them."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "It looks like a School Guide. Humans wrote down their ideas and knowledge in such objects."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "You have never looked happier."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Give me time to study it. There may be one or two human ideas worth keeping."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "Can I help?"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Another time Mochi, another time."
        },
        {
          "classes": [],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "Mochi leaves happily, looking forward to this other time."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Let us know if you find something useful in there. I'll check on Mochi, making sure he doesn't empty our food stocks after such false promises."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/resources/Books_Final.png",
        "alt": "A mysterious book found during scouting."
      }
    },
    {
      "id": "ecran-story-6b",
      "name": "A job for everyone",
      "flag": "story6bVue",
      "trigger": "The School Guide is learned for the first time.",
      "closeButton": {
        "label": "Let's build it!",
        "handler": "validerStoryJob()",
        "actionSummary": "Close the story and open the Gang Leader job discovery dialogue."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "I finished the guide! Humans have a special title for the Cat who leads an organization: Chief Executive Officer."
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "Bernardo carefully separates the page about the CEO from the rest of his notes."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "You read an entire book and kept the page with the biggest title."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "That is a complete coincidence."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochiPresetShocked",
          "html": "Have I heard Chief Eating Officer?"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "You have been training for that job your whole life."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "The useful part is giving every Cat a job that suits their strengths. We need to build a Job Center where the whole gang can learn."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "Should I start preparing for my CEO interview?"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "Applications open after we build the Job Center."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "That was a very polished no."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/interface/job.png",
        "alt": "Bernardo studies charts and diagrams in an open book."
      }
    },
    {
      "id": "ecran-story-salad",
      "name": "Chef's kiss",
      "flag": "storySaladVue",
      "trigger": "The first Catnip Salad is completed.",
      "closeButton": {
        "label": "Let's get stronger!",
        "handler": "fermerModal('ecran-story-salad')",
        "actionSummary": "Close the dialogue and return to the current screen."
      },
      "beats": [
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "The Catchen fills with the scent of fresh Catnip Salad."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochiPresetShocked",
          "html": "Our first meal is ready ! And it still needs a quality tester. I volunteer."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Of course you do."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "Someone has to protect the gang."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "The supervisor should get the first bite, I don't want to put you at risk Mochi."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "There are risks I am willing to take !"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Your courage continues to amaze us."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/resources/Catnip Salad_Final.png",
        "alt": "A freshly prepared Catnip Salad."
      }
    },
    {
      "id": "ecran-story-seminar",
      "name": "Everybody loves seminars, right?",
      "flag": "storySeminarVue",
      "trigger": "The Corporate Seminar Booklet is learned for the first time.",
      "closeButton": {
        "label": "Let's build it!",
        "handler": "fermerModal('ecran-story-seminar')",
        "actionSummary": "Close the dialogue and return to the current screen."
      },
      "beats": [
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "Bernardo closes the Corporate Seminar Booklet and stares into the distance."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "Did the book say something scary?"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "It says seminars create aligned teams through motivational speeches and structured reflection."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Do humans understand those words?"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "Probably not, but training together is a good idea. We should upgrade the Job Center."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochiPresetShocked",
          "html": "Will our team get matching scarves?"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "He heard team and immediately planned a parade."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "We would look very organized."
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Fine, but I am not doing trust falls."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "I would catch you!"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "I couldn't be less sure about anything else."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Job Center upgrade first. Scarves and falling exercises can wait."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/resources/Books_Final.png",
        "alt": "A corporate seminar booklet."
      }
    },
    {
      "id": "ecran-story-explorator",
      "name": "A New Horizon",
      "flag": "storyExploratorVue",
      "trigger": "The first Explorator finishes training, or an existing Explorator is detected when loading.",
      "closeButton": {
        "label": "Open the map",
        "handler": "ouvrirCarteDepuisStoryExplorator()",
        "actionSummary": "Close the dialogue and open the Exploration map."
      },
      "beats": [
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "The first Explorator steps out of the Job Center with a map tucked beneath one paw."
        },
        {
          "classes": [],
          "speakerClass": "explorator",
          "speakerName": "Explorator",
          "portraitClass": "explorator",
          "html": "I can read tracks, mark safe paths, and find my way home without chasing my own tail."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "Excellent work! You are ready to lead our first expedition beyond the fence."
        },
        {
          "classes": [],
          "speakerClass": "explorator",
          "speakerName": "Explorator",
          "portraitClass": "explorator",
          "html": "Where do we start?"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Close to home. A good leader does not risk the gang just to make him shine."
        },
        {
          "classes": [],
          "speakerClass": "explorator",
          "speakerName": "Explorator",
          "portraitClass": "explorator",
          "html": "The trash bins?"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "Surprise Bins. Please use the official expedition terminology."
        },
        {
          "classes": [],
          "speakerClass": "explorator",
          "speakerName": "Explorator",
          "portraitClass": "explorator",
          "html": "I will write down both."
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "This cat is now an Explorator. You can explore the neighborhood using the map in the Explorations tab.",
          "id": "story-explorator-unlock-copy"
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Cat faces/Bernardo.png",
        "alt": "Portrait of the gang's first Explorator."
      }
    },
    {
      "id": "ecran-story-cannelle-bargain-intro",
      "name": "Cannelle's Bargain",
      "flag": "storyCannelleBargainIntroVue",
      "trigger": "This scene currently has no documented automatic trigger.",
      "closeButton": {
        "label": "See the rules",
        "handler": "terminerIntroCannelleBargain()",
        "actionSummary": "Close the dialogue and return to the current screen."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "cannelle",
          "speakerName": "Cannelle",
          "portraitClass": "cannelle",
          "html": "All that Food you shared with me has put me in a generous mood. How about a little game?"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "A game?"
        },
        {
          "classes": [],
          "speakerClass": "cannelle",
          "speakerName": "Cannelle",
          "portraitClass": "cannelle",
          "html": "I’ll show us three deals. Pick the best bargain before I do. Quick thinking makes a good shopkeeper."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "And if I beat you?"
        },
        {
          "classes": [],
          "speakerClass": "cannelle",
          "speakerName": "Cannelle",
          "portraitClass": "cannelle",
          "html": "Then maybe I’ll make it worth your while."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/interface/gold-coin.png",
        "alt": "A gold coin used in Cannelle's supplier offers."
      }
    },
    {
      "id": "ecran-story-cannelle-bargain-victory",
      "name": "A Silver Prize",
      "flag": "storyCannelleBargainVictoryVue",
      "trigger": "This scene currently has no documented automatic trigger.",
      "closeButton": {
        "label": "Take the Token",
        "handler": "terminerDialoguePremiereVictoireCannelleBargain()",
        "actionSummary": "Close the dialogue and return to the current screen."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "cannelle",
          "speakerName": "Cannelle",
          "portraitClass": "cannelle",
          "html": "All right, all right. You won. Here — your prize."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Wait... this is silver. We were playing with gold coins."
        },
        {
          "classes": [],
          "speakerClass": "cannelle",
          "speakerName": "Cannelle",
          "portraitClass": "cannelle",
          "html": "You didn’t seriously think I was going to give you my gold coins, did you?"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Right... thanks, I guess."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/resources/silver-coin.png",
        "alt": "Cannelle's silver Token."
      }
    },
    {
      "id": "ecran-story-bird",
      "name": "The bird",
      "flag": "storyBirdVue",
      "trigger": "The first bird event becomes available.",
      "closeButton": {
        "label": "GO, BERNARDO!",
        "handler": "fermerStoryBird()",
        "actionSummary": "Close the dialogue and start the pending bird mini-game."
      },
      "beats": [
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "A branch rustles at the back of the garden."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetAngry",
          "html": "Nobody move."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochiPresetShocked",
          "html": "Is it dangerous?"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Worse. It has feathers."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetAngry",
          "html": "Keep your voices down. I am going to approach it."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "Do you want me to distract it?"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Stop Mochi ! That's not how hunting works !"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "Please keep explaining stealth out loud. The bird may learn things."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetAngry",
          "html": "Stay low, keep your tails still, and wait for my signal."
        },
        {
          "classes": [
            "intro-miaou"
          ],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "A leaf falls between them."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochiPresetShocked",
          "html": "Was that the signal?"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetAngry",
          "html": "It is now. I'M GOING IN!"
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/interface/Bird Minigame Icon_Final.png",
        "alt": "bird"
      }
    },
    {
      "id": "ecran-story-naya-recruit",
      "name": "Naya's Proposal",
      "flag": "storyNayaRecruitVue",
      "trigger": "Naya's successful sixteenth-recruit confirmation closes.",
      "closeButton": {
        "label": "Build Naya's Inn",
        "handler": "terminerStoryRecrutementNaya()",
        "actionSummary": "Unlock Naya's Inn in Camp Buildings."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "naya",
          "speakerName": "Naya",
          "portraitClass": "naya",
          "html": "Hi there! I've been watching your camp grow and there are quite a few of you here now."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Indeed our camp grew a lot these past few days. You're welcome to join us as well and add your talents to the crew."
        },
        {
          "classes": [],
          "speakerClass": "naya",
          "speakerName": "Naya",
          "portraitClass": "naya",
          "html": "I'm an innkeeper. A place where everyone can meet and welcome travelers passing through would fit this camp nicely."
        },
        {
          "classes": [],
          "speakerClass": "naya",
          "speakerName": "Naya",
          "portraitClass": "naya",
          "html": "If you build me an inn, I'll run it. Wandering Cats will have somewhere warm to stop, and they may bring useful opportunities."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernardPresetHappy",
          "html": "An inn, huh? A proper place for the Gang to gather, and a few new paws passing through. You've got a deal!"
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Cat faces/naya.png",
        "alt": "Naya"
      }
    },
    {
      "id": "ecran-story-naya-inn-complete",
      "name": "Naya Opens the Inn",
      "flag": "storyNayaInnCompleteVue",
      "trigger": "This scene currently has no documented automatic trigger.",
      "closeButton": {
        "label": "Open the Inn",
        "handler": "terminerStoryNayaInn()",
        "actionSummary": "Close the dialogue and return to the current screen."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "naya",
          "speakerName": "Naya",
          "portraitClass": "naya",
          "html": "It's perfect. Thank you, Bernardo."
        },
        {
          "classes": [],
          "speakerClass": "naya",
          "speakerName": "Naya",
          "portraitClass": "naya",
          "html": "I'll take it from here. Travelers can rest, share what they've learned and bring a little life from outside the Camp."
        },
        {
          "classes": [],
          "speakerClass": "naya",
          "speakerName": "Naya",
          "portraitClass": "naya",
          "html": "Come by each day. You never know who's passing through, or what opportunity they might bring."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Welcome to the Camp, Naya. Let's see what your guests bring us."
        }
      ],
      "asset": {
        "type": "icon",
        "src": "img/Cat faces/naya.png",
        "alt": "Naya"
      }
    },
    {
      "id": "ecran-story-world-map",
      "name": "A Wider World",
      "flag": "storyWorldMapVue",
      "trigger": "Compass owned and Navigate through the woods reward claimed, with a functional Operation Table; shown once, including eligible older saves.",
      "closeButton": {
        "label": "Open World Map",
        "handler": "ouvrirWorldMapDepuisStory()",
        "actionSummary": "Open the World Map in Explore without starting a mission or granting a reward."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "The trail leads beyond the neighbourhood. Let's mark it on our map."
        },
        {
          "classes": [],
          "speakerClass": "mochi",
          "speakerName": "Mochi",
          "portraitClass": "mochi",
          "html": "Can we mark the way home, too?"
        },
        {
          "classes": [],
          "speakerClass": "luna",
          "speakerName": "Luna",
          "portraitClass": "luna",
          "html": "That's why we brought the compass."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Every path we discover belongs here. One trail at a time."
        }
      ]
    },
    {
      "id": "ecran-story-bramble",
      "name": "A Lesson in the Woods",
      "flag": "storyBrambleVue",
      "trigger": "World Map accessible and the woodland Training clearing revealed; shown until Bramble's lesson is accepted, including eligible older saves.",
      "closeButton": {
        "label": "Learn Fighter training",
        "handler": "apprendreFighterDepuisStory()",
        "actionSummary": "Accept Bramble's lesson to unlock Fighter training at the existing Job Center; no Cat is trained and no equipment is granted."
      },
      "beats": [
        {
          "classes": [],
          "speakerClass": null,
          "speakerName": null,
          "portraitClass": null,
          "html": "A grey-brown Cat steps out from behind the training dummy. One ear has a small notch. He looks more curious than surprised."
        },
        {
          "classes": [],
          "speakerClass": "bramble",
          "speakerName": "Bramble",
          "portraitClass": "bramble",
          "html": "Visitors. I'm Bramble. Are you following the trail, or did you come to practise?"
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "We followed the trail. But if there's something out here we can't talk our way past, I'd like our gang to be ready."
        },
        {
          "classes": [],
          "speakerClass": "bramble",
          "speakerName": "Bramble",
          "portraitClass": "bramble",
          "html": "Then start with a Fighter. I'll teach you the basics so you can train one at your Job Center. Fighting takes practice of its own."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Would you like to come back with us? We have some very comfortable boxes."
        },
        {
          "classes": [],
          "speakerClass": "bramble",
          "speakerName": "Bramble",
          "portraitClass": "bramble",
          "html": "Tempting. But these woods are my home. Your Fighter will need daggers and leather protection. You'll have to make those yourselves."
        },
        {
          "classes": [],
          "speakerClass": "bernard",
          "speakerName": "Bernardo",
          "portraitClass": "bernard",
          "html": "Then we'll begin with the training. Thank you, Bramble."
        }
      ]
    }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
