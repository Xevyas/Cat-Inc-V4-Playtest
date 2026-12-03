(function(root) {
  "use strict";
  const CatInc = root.CatInc = root.CatInc || {};
  CatInc.data = CatInc.data || {};
  function deepFreeze(value) {
    if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
    Object.keys(value).forEach(function(key) { deepFreeze(value[key]); });
    return Object.freeze(value);
  }
  CatInc.data.exploration = deepFreeze({
  "schemaVersion": 2,
  "regions": {
    "startingNeighbourhood": {
      "id": "startingNeighbourhood",
      "nom": "Starting Neighbourhood",
      "mapImg": "img/Maps/map-a8ada9eba13cc2b4bc7a-r7.webp",
      "zones": {
        "D1": {
          "id": "D1",
          "nom": "Home",
          "type": "home",
          "icone": "🏠",
          "difficulte": 0,
          "duree": 0,
          "slots": 0,
          "description": "",
          "gridLabel": "D1",
          "occupiedCells": [
            {
              "x": 3,
              "y": 1
            }
          ]
        },
        "C1": {
          "id": "C1",
          "nom": "Left neighbor",
          "type": "neighbor",
          "icone": "🏡",
          "difficulte": 18,
          "duree": 600,
          "slots": 2,
          "description": "Looks like our humans but nextdoor. They probably throw useful items as well.",
          "gridLabel": "C1",
          "occupiedCells": [
            {
              "x": 2,
              "y": 1
            }
          ]
        },
        "E1": {
          "id": "E1",
          "nom": "Right neighbor",
          "type": "neighbor",
          "icone": "🏡",
          "difficulte": 20,
          "duree": 600,
          "slots": 2,
          "description": "Looks like our humans but nextdoor. They probably throw useful items as well.",
          "gridLabel": "E1",
          "occupiedCells": [
            {
              "x": 4,
              "y": 1
            }
          ]
        },
        "B1": {
          "id": "B1",
          "nom": "Empty Garden",
          "type": "other",
          "icone": "🌿",
          "difficulte": 20,
          "duree": 1200,
          "slots": 2,
          "description": "Untamed grass, nobody tending it. Smells like mice have been through.",
          "gridLabel": "B1",
          "occupiedCells": [
            {
              "x": 1,
              "y": 1
            }
          ]
        },
        "A1": {
          "id": "A1",
          "nom": "House under construction",
          "type": "chantier",
          "icone": "🏗️",
          "difficulte": 20,
          "duree": 1500,
          "slots": 2,
          "description": "Humans are building something here. Lots of wood and scrap material piling up. Empty at night.",
          "gridLabel": "A1",
          "occupiedCells": [
            {
              "x": 0,
              "y": 1
            }
          ]
        },
        "F1": {
          "id": "F1",
          "nom": "Empty Garden",
          "type": "other",
          "icone": "🌿",
          "difficulte": 20,
          "duree": 1200,
          "slots": 2,
          "description": "Untamed grass, nobody tending it. Smells like mice have been through.",
          "gridLabel": "F1",
          "occupiedCells": [
            {
              "x": 5,
              "y": 1
            }
          ]
        },
        "G1": {
          "id": "G1",
          "nom": "Squatted House",
          "type": "neighbor",
          "icone": "🏚️",
          "difficulte": 20,
          "duree": 1500,
          "slots": 2,
          "description": "Something feels off about this place. No usual human signs. Saw a light through the boards at night once.",
          "gridLabel": "G1",
          "occupiedCells": [
            {
              "x": 6,
              "y": 1
            }
          ]
        },
        "residentialStreet": {
          "id": "residentialStreet",
          "nom": "Residential Bloc Street",
          "type": "street",
          "icone": "🛣️",
          "difficulte": 22,
          "duree": 1800,
          "slots": 2,
          "description": "The street in front of the houses. Bins come out on Thursdays. Dogs in the morning — Be careful.",
          "gridLabel": "A2",
          "occupiedCells": [
            {
              "x": 0,
              "y": 2
            },
            {
              "x": 1,
              "y": 2
            },
            {
              "x": 2,
              "y": 2
            },
            {
              "x": 3,
              "y": 2
            },
            {
              "x": 4,
              "y": 2
            },
            {
              "x": 5,
              "y": 2
            },
            {
              "x": 6,
              "y": 2
            }
          ]
        },
        "commercialStreet": {
          "id": "commercialStreet",
          "nom": "Commercial Street",
          "type": "street",
          "icone": "🛣️",
          "difficulte": 22,
          "duree": 2400,
          "slots": 2,
          "description": "A busy road. Cars and trucks, engines idling. Smells like petrol. I don't like it.",
          "gridLabel": "D3",
          "occupiedCells": [
            {
              "x": 3,
              "y": 3
            },
            {
              "x": 3,
              "y": 4
            }
          ]
        },
        "gasStation": {
          "id": "gasStation",
          "nom": "Gas Station",
          "type": "shop",
          "icone": "⛽",
          "difficulte": 24,
          "duree": 3000,
          "slots": 2,
          "description": "That brightly lit corner that never closes. Cars are stopping in front and leaving a few minutes after. Weird place.",
          "gridLabel": "A3",
          "occupiedCells": [
            {
              "x": 0,
              "y": 3
            },
            {
              "x": 0,
              "y": 4
            },
            {
              "x": 1,
              "y": 3
            },
            {
              "x": 1,
              "y": 4
            }
          ]
        },
        "parkingLeft": {
          "id": "parkingLeft",
          "nom": "Parking",
          "type": "other",
          "icone": "🅿️",
          "difficulte": 22,
          "duree": 2400,
          "slots": 2,
          "description": "A wide open area full of parked cars. Lots of shadows. Quiet at night.",
          "gridLabel": "C3",
          "occupiedCells": [
            {
              "x": 2,
              "y": 3
            },
            {
              "x": 2,
              "y": 4
            }
          ]
        },
        "parkingRight": {
          "id": "parkingRight",
          "nom": "Parking",
          "type": "other",
          "icone": "🅿️",
          "difficulte": 23,
          "duree": 2400,
          "slots": 2,
          "description": "A wide open area full of parked cars. Lots of shadows. Quiet at night.",
          "gridLabel": "E3",
          "occupiedCells": [
            {
              "x": 4,
              "y": 3
            },
            {
              "x": 4,
              "y": 4
            }
          ]
        },
        "supermarket": {
          "id": "supermarket",
          "nom": "Supermarket",
          "type": "shop",
          "icone": "🛒",
          "difficulte": 24,
          "duree": 3000,
          "slots": 2,
          "description": "The glass building where humans carry out lots of plastic bags. Smells great with loads of unidentified smells. I need to get in there.",
          "gridLabel": "F3",
          "occupiedCells": [
            {
              "x": 5,
              "y": 3
            },
            {
              "x": 5,
              "y": 4
            },
            {
              "x": 6,
              "y": 3
            },
            {
              "x": 6,
              "y": 4
            }
          ]
        },
        "forestEntrance": {
          "id": "forestEntrance",
          "nom": "Forest Entrance",
          "type": "forest",
          "icone": "🌲",
          "difficulte": 26,
          "duree": 3600,
          "slots": 2,
          "description": "Where the street ends and the trees begin. Nature seems to have resisted human greediness. At least for now...",
          "gridLabel": "A5",
          "occupiedCells": [
            {
              "x": 0,
              "y": 5
            },
            {
              "x": 1,
              "y": 5
            },
            {
              "x": 2,
              "y": 5
            },
            {
              "x": 3,
              "y": 5
            },
            {
              "x": 4,
              "y": 5
            },
            {
              "x": 5,
              "y": 5
            },
            {
              "x": 6,
              "y": 5
            }
          ]
        }
      },
      "columns": 7,
      "rows": 5,
      "artwork": {
        "iconId": "map-a8ada9eba13cc2b4bc7a",
        "revision": 7
      }
    },
    "woodlandEntrance": {
      "id": "woodlandEntrance",
      "nom": "Woodland Entrance",
      "columns": 6,
      "rows": 5,
      "startZone": "woodlandEntrance.entry",
      "unlock": {
        "requiredItem": "compass",
        "requiredCampaign": "navigateThroughWoods"
      },
      "mapImg": "img/Maps/map-8b8f4a58ad4284e9046e-r2.webp",
      "zones": {
        "woodlandEntrance.entry": {
          "id": "woodlandEntrance.entry",
          "nom": "Woodland entrance",
          "type": "other",
          "gridLabel": "C1",
          "description": "A wooden sign marks the trail back to the neighbourhood.",
          "difficulte": 0,
          "duree": 0,
          "slots": 0,
          "occupiedCells": [
            {
              "x": 2,
              "y": 1
            },
            {
              "x": 3,
              "y": 1
            }
          ],
          "icone": "forest"
        },
        "woodlandEntrance.training": {
          "id": "woodlandEntrance.training",
          "nom": "Training clearing",
          "type": "other",
          "gridLabel": "A1",
          "description": "An open clearing among the trees, with training dummies ready for practice.",
          "difficulte": 28,
          "duree": 3600,
          "slots": 2,
          "occupiedCells": [
            {
              "x": 0,
              "y": 1
            },
            {
              "x": 1,
              "y": 1
            },
            {
              "x": 0,
              "y": 2
            },
            {
              "x": 1,
              "y": 2
            }
          ],
          "icone": "forest"
        },
        "woodlandEntrance.berries": {
          "id": "woodlandEntrance.berries",
          "nom": "Berry grove",
          "type": "forest",
          "gridLabel": "E1",
          "description": "Berry bushes grow beside the woodland trail.",
          "difficulte": 27,
          "duree": 3600,
          "slots": 2,
          "occupiedCells": [
            {
              "x": 4,
              "y": 1
            },
            {
              "x": 5,
              "y": 1
            },
            {
              "x": 4,
              "y": 2
            },
            {
              "x": 5,
              "y": 2
            }
          ],
          "icone": "forest"
        },
        "woodlandEntrance.stream": {
          "id": "woodlandEntrance.stream",
          "nom": "Fallen-log crossing",
          "type": "other",
          "gridLabel": "D3",
          "description": "A fallen trunk bridges the quiet stream.",
          "difficulte": 28,
          "duree": 5400,
          "slots": 2,
          "occupiedCells": [
            {
              "x": 3,
              "y": 3
            },
            {
              "x": 4,
              "y": 3
            },
            {
              "x": 5,
              "y": 3
            }
          ],
          "icone": "forest"
        },
        "woodlandEntrance.cabin": {
          "id": "woodlandEntrance.cabin",
          "nom": "Abandoned cabin",
          "type": "building",
          "gridLabel": "A4",
          "description": "A small abandoned cabin stands among the trees.",
          "difficulte": 29,
          "duree": 5400,
          "slots": 2,
          "occupiedCells": [
            {
              "x": 0,
              "y": 4
            },
            {
              "x": 1,
              "y": 4
            },
            {
              "x": 0,
              "y": 5
            },
            {
              "x": 1,
              "y": 5
            }
          ],
          "icone": "forest"
        },
        "woodlandEntrance.hollowTree": {
          "id": "woodlandEntrance.hollowTree",
          "nom": "Hollow tree",
          "type": "forest",
          "gridLabel": "E4",
          "description": "A broad hollow tree overlooks the trail. A territorial woodland rat guards the notes hidden inside.",
          "difficulte": 31,
          "duree": 7200,
          "slots": 2,
          "occupiedCells": [
            {
              "x": 4,
              "y": 4
            },
            {
              "x": 5,
              "y": 4
            },
            {
              "x": 4,
              "y": 5
            },
            {
              "x": 5,
              "y": 5
            }
          ],
          "icone": "forest"
        },
        "woodlandEntrance.paths": {
          "id": "woodlandEntrance.paths",
          "nom": "Woodland trail",
          "type": "street",
          "gridLabel": "C2",
          "description": "A winding trail connects the woodland clearings.",
          "difficulte": 27,
          "duree": 3600,
          "slots": 2,
          "occupiedCells": [
            {
              "x": 2,
              "y": 2
            },
            {
              "x": 3,
              "y": 2
            },
            {
              "x": 2,
              "y": 3
            },
            {
              "x": 2,
              "y": 4
            },
            {
              "x": 3,
              "y": 4
            },
            {
              "x": 3,
              "y": 5
            }
          ],
          "icone": "forest"
        },
        "woodlandEntrance.westWoods": {
          "id": "woodlandEntrance.westWoods",
          "nom": "Western trees",
          "type": "forest",
          "gridLabel": "A3",
          "description": "A dense stand of trees on the western edge.",
          "difficulte": 28,
          "duree": 5400,
          "slots": 2,
          "occupiedCells": [
            {
              "x": 0,
              "y": 3
            },
            {
              "x": 1,
              "y": 3
            }
          ],
          "icone": "forest"
        },
        "woodlandEntrance.northWoods": {
          "id": "woodlandEntrance.northWoods",
          "nom": "Northern trees",
          "type": "forest",
          "gridLabel": "C5",
          "description": "The woods continue beyond the northern trail.",
          "difficulte": 33,
          "duree": 7200,
          "slots": 2,
          "occupiedCells": [
            {
              "x": 2,
              "y": 5
            }
          ],
          "icone": "forest"
        }
      },
      "artwork": {
        "iconId": "map-8b8f4a58ad4284e9046e",
        "revision": 2
      }
    }
  },
  "campaigns": {
    "searchWoodlandCabin": {
      "id": "searchWoodlandCabin",
      "nom": "Search the abandoned workshop",
      "description": "Search the cabin's shelves and workbench for workshop plans. No fighting is needed, and no finished equipment is hidden here.",
      "difficulte": 39,
      "duree": 5400,
      "slots": 2,
      "bigReward": true,
      "recompense": "workshopPlans",
      "zone": "woodlandEntrance.cabin"
    },
    "checkTheTrash": {
      "id": "checkTheTrash",
      "nom": "Search our trash",
      "description": "Dig through the bins at home. You never know what's there.",
      "difficulte": 1,
      "duree": 300,
      "slots": 1,
      "recompense": "schoolGuide",
      "zone": "D1"
    },
    "searchHomeHouse": {
      "id": "searchHomeHouse",
      "nom": "Search the house",
      "description": "The house is empty now. Search quickly before the humans come back.",
      "lockedDescription": "There may be useful things inside, but a human is still home.",
      "difficulte": 16,
      "duree": 3600,
      "slots": 2,
      "recompense": "engineerGuide",
      "zone": "D1",
      "unlockAfterStory": "storyHouseEvacuationVue",
      "lockedReason": "Human inside the house. Your cats can't search it yet.",
      "demoUnavailable": true
    },
    "searchNeighborTrash": {
      "id": "searchNeighborTrash",
      "nom": "Search Neighbor's trash",
      "description": "The right neighbor throws away more than they should. Time to investigate.",
      "difficulte": 20,
      "duree": 600,
      "slots": 2,
      "recompense": "fishingGuide",
      "zone": "E1"
    },
    "searchRightGarden": {
      "id": "searchRightGarden",
      "nom": "Search the garden",
      "description": "A few scraps are visible in a corner of the garden, as if people have been tossing their trash over the fence.",
      "difficulte": 20,
      "duree": 1200,
      "slots": 2,
      "recompense": "humanLeftovers",
      "recompenseQty": 10,
      "zone": "F1"
    },
    "searchRightHouse": {
      "id": "searchRightHouse",
      "nom": "Search the house",
      "description": "This house Campaign is not available yet.",
      "difficulte": 0,
      "duree": 0,
      "slots": 2,
      "recompense": null,
      "zone": "E1",
      "unlockAfterStory": "storyRightHouseEvacuationVue",
      "lockedReason": "Human inside the house. Your cats can't search it yet.",
      "demoUnavailable": true
    },
    "searchLeftNeighborTrash": {
      "id": "searchLeftNeighborTrash",
      "nom": "Search Left Neighbor's Trash",
      "description": "The left neighbor throws away more than they should. Time to investigate.",
      "difficulte": 20,
      "duree": 600,
      "slots": 2,
      "recompense": "humanLeftovers",
      "recompenseQty": 10,
      "zone": "C1"
    },
    "searchLeftGarden": {
      "id": "searchLeftGarden",
      "nom": "Search the garden",
      "description": "A few scraps are visible in a corner of the garden, as if people have been tossing their trash over the fence.",
      "difficulte": 20,
      "duree": 1200,
      "slots": 2,
      "recompense": "humanLeftovers",
      "recompenseQty": 10,
      "zone": "B1"
    },
    "searchLeftHouse": {
      "id": "searchLeftHouse",
      "nom": "Search Left Neighbor's House",
      "description": "The left neighbors have left in a hurry. Their empty house may hold useful tools and ideas.",
      "difficulte": 18,
      "duree": 4800,
      "slots": 2,
      "recompense": "teamworkGuide",
      "zone": "C1",
      "unlockAfterStory": "storyLeftHouseEvacuationVue",
      "lockedReason": "Human inside the house. Your cats can't search it yet.",
      "demoUnavailable": true
    },
    "exploreSquattedGarden": {
      "id": "exploreSquattedGarden",
      "nom": "Explore the Garden",
      "description": "The garden outside the squatted house looks abandoned. Something might be hidden in there.",
      "difficulte": 22,
      "duree": 1800,
      "slots": 2,
      "recompense": "stoneGuide",
      "zone": "G1"
    },
    "searchSquattedHouse": {
      "id": "searchSquattedHouse",
      "nom": "Search the House",
      "description": "The house itself hides more secrets — but dangerous threats lurk inside.",
      "difficulte": 0,
      "duree": 0,
      "slots": 2,
      "recompense": null,
      "zone": "G1",
      "unlockAfterCampaign": "exploreSquattedGarden",
      "lockedReason": "⚠️ Threats detected inside — your cats can't fight them yet."
    },
    "exploreGroundFloor": {
      "id": "exploreGroundFloor",
      "nom": "Explore the Ground Floor",
      "description": "The ground floor is being renovated. Time to take a look around.",
      "difficulte": 22,
      "duree": 1800,
      "slots": 2,
      "recompense": "constructionPlan",
      "zone": "A1"
    },
    "exploreBasement": {
      "id": "exploreBasement",
      "nom": "Explore the Basement",
      "description": "Below the ground floor lies a basement no one seems to have touched in years. Might be worth a look.",
      "difficulte": 25,
      "duree": 3600,
      "slots": 2,
      "bigReward": true,
      "recompense": "seminarGuide",
      "zone": "A1",
      "unlockAfterCampaign": "exploreGroundFloor"
    },
    "searchUpperFloor": {
      "id": "searchUpperFloor",
      "nom": "Search the upper floor",
      "description": "The builders left the upper floor exposed behind the scaffolding. Climb up, search the unfinished rooms, and get back down before the crew returns.",
      "difficulte": 25,
      "duree": 3600,
      "slots": 2,
      "bigReward": true,
      "recompense": "sturdyHousePlans",
      "zone": "A1",
      "unlockAfterCampaign": "exploreGroundFloor"
    },
    "searchLeftParking": {
      "id": "searchLeftParking",
      "nom": "Search the parking",
      "description": "A pile of materials used by humans seems to be piling up in one corner of the parking lot.",
      "difficulte": 24,
      "duree": 2400,
      "slots": 2,
      "recompenses": [
        {
          "recompense": "rockBricks",
          "qty": 2
        }
      ],
      "zone": "parkingLeft"
    },
    "searchRightParking": {
      "id": "searchRightParking",
      "nom": "Search the parking",
      "description": "A pile of materials used by humans seems to be piling up in one corner of the parking lot.",
      "difficulte": 24,
      "duree": 2400,
      "slots": 2,
      "recompenses": [
        {
          "recompense": "rockBricks",
          "qty": 1
        },
        {
          "recompense": "basicWoodPlanks",
          "qty": 5
        }
      ],
      "zone": "parkingRight"
    },
    "infiltrateSupermarket": {
      "id": "infiltrateSupermarket",
      "nom": "Infiltrate the Supermarket",
      "description": "The supermarket is full of things we need. We just need to get in there without being noticed.",
      "difficulte": 32,
      "duree": 3600,
      "slots": 2,
      "bigReward": true,
      "recompense": "cannedCatFood",
      "recompenseQty": 2,
      "zone": "supermarket"
    },
    "checkSupermarketBookSection": {
      "id": "checkSupermarketBookSection",
      "nom": "Check the book section",
      "description": "The humans keep a whole section of books about becoming better versions of themselves. Let's see what all the fuss is about.",
      "difficulte": 32,
      "duree": 3600,
      "slots": 2,
      "bigReward": true,
      "recompense": "dailyPurpose",
      "zone": "supermarket",
      "unlockAfterCampaign": "infiltrateSupermarket"
    },
    "exploreOutside": {
      "id": "exploreOutside",
      "nom": "Explore the outside",
      "description": "Have a look around this strange structure, I also spotted a potential back entrance we could use",
      "difficulte": 25,
      "duree": 2400,
      "slots": 2,
      "recompenses": [
        {
          "recompense": "basicWoodPlanks",
          "qty": 10
        },
        {
          "recompense": "humanLeftovers",
          "qty": 20
        },
        {
          "recompense": "humanWorkersFood",
          "qty": 1
        }
      ],
      "zone": "gasStation"
    },
    "sneakBackEntrance": {
      "id": "sneakBackEntrance",
      "nom": "Sneak through the back entrance",
      "description": "Slip through the back door while the humans are busy out front. Search quickly, keep quiet, and leave no pawprints behind.",
      "difficulte": 32,
      "duree": 5400,
      "slots": 2,
      "bigReward": true,
      "recompense": "compass",
      "zone": "gasStation",
      "unlockAfterCampaign": "exploreOutside"
    },
    "navigateThroughWoods": {
      "id": "navigateThroughWoods",
      "nom": "Navigate through the woods",
      "description": "With the Compass in paw, follow the trail through the woods and see what lies beyond our neighbourhood.",
      "difficulte": 34,
      "duree": 5400,
      "slots": 2,
      "bigReward": true,
      "recompense": "worldMap",
      "requiredItem": "compass",
      "zone": "forestEntrance"
    }
  },
  "scoutings": {
    "searchTrashAgain": {
      "id": "searchTrashAgain",
      "nom": "Search our trash again",
      "description": "Keep digging — there's always something new in the bins.",
      "difficulte": 1,
      "duree": 600,
      "slots": 1,
      "recompense": "humanLeftovers",
      "recompenseRange": [
        {
          "qty": 1,
          "weight": 70
        },
        {
          "qty": 2,
          "weight": 20
        },
        {
          "qty": 3,
          "weight": 10
        }
      ],
      "zone": "D1",
      "unlockCampaign": "checkTheTrash",
      "availableUntilStory": "storyHouseEvacuationVue"
    },
    "huntAroundEmptyHome": {
      "id": "huntAroundEmptyHome",
      "nom": "Hunt around the empty house",
      "description": "Search the quiet property for small preys",
      "difficulte": 4,
      "duree": 4500,
      "slots": 1,
      "zone": "D1",
      "unlockCampaign": "checkTheTrash",
      "unlockAfterStory": "storyHouseEvacuationVue",
      "recompense": "smallprey",
      "recompenseRange": [
        {
          "qty": 1,
          "weight": 70
        },
        {
          "qty": 2,
          "weight": 20
        },
        {
          "qty": 3,
          "weight": 10
        }
      ]
    },
    "searchNeighborTrashAgain": {
      "id": "searchNeighborTrashAgain",
      "nom": "Search neighbor's trash again",
      "description": "The right neighbor keeps throwing good stuff away. Worth another look.",
      "difficulte": 3,
      "duree": 900,
      "slots": 1,
      "recompense": "humanLeftovers",
      "recompenseRange": [
        {
          "qty": 1,
          "weight": 70
        },
        {
          "qty": 2,
          "weight": 20
        },
        {
          "qty": 3,
          "weight": 10
        }
      ],
      "zone": "E1",
      "unlockCampaign": "searchNeighborTrash",
      "availableUntilStory": "storyRightHouseEvacuationVue"
    },
    "huntAroundEmptyRightHouse": {
      "id": "huntAroundEmptyRightHouse",
      "nom": "Hunt around the empty right house",
      "description": "Search the quiet property for small prey",
      "difficulte": 4,
      "duree": 4500,
      "slots": 1,
      "recompense": "smallprey",
      "zone": "E1",
      "unlockCampaign": "searchNeighborTrash",
      "unlockAfterStory": "storyRightHouseEvacuationVue",
      "recompenseRange": [
        {
          "qty": 1,
          "weight": 70
        },
        {
          "qty": 2,
          "weight": 20
        },
        {
          "qty": 3,
          "weight": 10
        }
      ]
    },
    "searchLeftNeighborTrashAgain": {
      "id": "searchLeftNeighborTrashAgain",
      "nom": "Search left neighbor's trash again",
      "description": "The left neighbor keeps throwing good stuff away. Worth another look.",
      "difficulte": 3,
      "duree": 900,
      "slots": 1,
      "recompense": "humanLeftovers",
      "recompenseRange": [
        {
          "qty": 1,
          "weight": 70
        },
        {
          "qty": 2,
          "weight": 20
        },
        {
          "qty": 3,
          "weight": 10
        }
      ],
      "zone": "C1",
      "unlockCampaign": "searchLeftNeighborTrash",
      "availableUntilStory": "storyLeftHouseEvacuationVue"
    },
    "huntAroundEmptyLeftHouse": {
      "id": "huntAroundEmptyLeftHouse",
      "nom": "Hunt around the empty left house",
      "description": "Search the quiet property for small prey",
      "difficulte": 4,
      "duree": 4500,
      "slots": 1,
      "recompense": "smallprey",
      "zone": "C1",
      "unlockCampaign": "searchLeftNeighborTrash",
      "unlockAfterStory": "storyLeftHouseEvacuationVue",
      "recompenseRange": [
        {
          "qty": 1,
          "weight": 70
        },
        {
          "qty": 2,
          "weight": 20
        },
        {
          "qty": 3,
          "weight": 10
        }
      ]
    },
    "searchBasementAgain": {
      "id": "searchBasementAgain",
      "nom": "Search Basement again",
      "description": "We may have missed a few things down there. Let's take another look.",
      "difficulte": 4,
      "duree": 6300,
      "slots": 1,
      "recompense": "humanWorkersFood",
      "recompenseRange": [
        {
          "qty": 1,
          "weight": 70
        },
        {
          "qty": 2,
          "weight": 20
        },
        {
          "qty": 3,
          "weight": 10
        }
      ],
      "zone": "A1",
      "unlockCampaign": "exploreBasement"
    },
    "raidSupermarketAgain": {
      "id": "raidSupermarketAgain",
      "nom": "Infiltrate the Supermarket again",
      "description": "We got something last time. Let's push our luck.",
      "difficulte": 7,
      "duree": 3600,
      "slots": 1,
      "recompenseTable": [
        {
          "recompense": "cannedCatFood",
          "qty": 1,
          "weight": 25
        },
        {
          "recompense": "humanWorkersFood",
          "qty": 1,
          "weight": 75
        }
      ],
      "dailyCannedCatFoodStock": 1,
      "zone": "supermarket",
      "unlockCampaign": "infiltrateSupermarket"
    },
    "stealGasStationAgain": {
      "id": "stealGasStationAgain",
      "nom": "Let's try stealing more",
      "description": "Now that we know the way in, let's try to bring back a few more useful things without being noticed.",
      "difficulte": 6,
      "duree": 10800,
      "slots": 1,
      "recompenseTable": [
        {
          "recompense": "humanWorkersFood",
          "qty": 2,
          "weight": 50
        },
        {
          "recompense": "humanWorkersFood",
          "qty": 4,
          "weight": 45
        },
        {
          "recompense": "cannedCatFood",
          "qty": 1,
          "weight": 5
        }
      ],
      "dailyCannedCatFoodStock": 1,
      "zone": "gasStation",
      "unlockCampaign": "sneakBackEntrance"
    },
    "huntBerryGrove": {
      "id": "huntBerryGrove",
      "nom": "Hunt in the berry grove",
      "description": "Small prey come for the fallen berries. A patient Cat can catch a few.",
      "difficulte": 11,
      "duree": 7200,
      "slots": 1,
      "recompense": "smallprey",
      "recompenseRange": [
        {
          "qty": 1,
          "weight": 70
        },
        {
          "qty": 2,
          "weight": 20
        },
        {
          "qty": 3,
          "weight": 10
        }
      ],
      "zone": "woodlandEntrance.berries"
    }
  },
  "worldMap": {
    "artworkManifest": "tools/camp_asset_studio/library/exploration-world-map/revision-1/approval.json",
    "nodes": [
      {
        "id": "industrialOutskirts",
        "nom": "Industrial Outskirts",
        "mapImg": "img/Maps/world-map-r1-industrial-outskirts.webp",
        "regionId": null
      },
      {
        "id": "riversideHamlet",
        "nom": "Riverside Hamlet",
        "mapImg": "img/Maps/world-map-r1-riverside-hamlet.webp",
        "regionId": null
      },
      {
        "id": "woodlandEntrance",
        "nom": "Woodland Entrance",
        "mapImg": "img/Maps/world-map-r1-woodland-entrance.webp",
        "regionId": "woodlandEntrance"
      },
      {
        "id": "startingNeighbourhood",
        "nom": "Starting Neighbourhood",
        "mapImg": "img/Maps/world-map-r1-starting-neighbourhood.webp",
        "regionId": "startingNeighbourhood"
      }
    ]
  }
});
})(typeof window !== "undefined" ? window : globalThis);
