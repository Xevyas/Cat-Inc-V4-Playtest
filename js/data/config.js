(function(root) {
  "use strict";

  const CatInc = root.CatInc = root.CatInc || {};
  CatInc.data = CatInc.data || {};

const CONFIG = {
  combatTraining: {
    xpPerSecond: 1,
    xpPerLevel: 300, // XP to leave level n = 300 * n (initial calibration).
    beginnerMaxLevel: 5 // Cleared encounters may raise it (`trainingMaxLevel`).
  },
  // Generic combat (#371): Fighter base stats, enemies and the encounter
  // catalogue. A new combat is one more `encounters` entry. Damage is
  // max(1, round(A × A / (A + Armour))), A being Attack × skill power.
  combat: {
    fighter: { baseHp: 20, hpPerLevel: 5, baseAttack: 2, armor: 0, attackSeconds: 2 },
    // Convalescence (#401): after an encounter a Fighter rests for the share
    // of `fullSeconds` matching the HP lost (a defeat costs all of it),
    // divided by the house's Resident Level Bonus (1 without one).
    convalescence: { fullSeconds: 3600 },
    enemies: {
      woodlandRat: { name: "Woodland Rat", hp: 40, attack: 7, armor: 13, attackSeconds: 2.5,
        iconId: "other-woodland-rat", portraitPath: "img/Icons/woodland-rat.png" }
    },
    encounters: {
      hollowTree: {
        name: "Hollow Tree encounter",
        zoneId: "woodlandEntrance.hollowTree",
        enemies: [{ enemyId: "woodlandRat", line: "front" }],
        rewardId: "hollowTreeLessons",
        clearedLog: "Hollow Tree cleared: Reinforced Daggers recipe, dummy exercise to Combat Lv 10.",
        recommendedLevel: 5,
        recommendedEquipment: ["pairedDaggers", "leatherProtection"],
        trainingMaxLevel: 10,
        defeatAdviceId: "hollowTreeDefeat"
      }
    }
  },
  stoneCathouse: {
    coutBasePlanks: 5,
    coutBaseBricks: 5,
    croissance:     1.7,
    speedBonus:     0.10
  },
  solidStoneCathouse: {
    coutBasePlanks: 10,
    coutBaseBricks: 5,
    croissance:     1.7,
    speedBonus:     0.40
  },
  scoutings: CatInc.data.exploration.scoutings,
  campaigns: CatInc.data.exploration.campaigns
};

const VITESSES = [1, 2, 5, 10, 50, 100, 500, 1000];

  CatInc.data.config = Object.freeze({
    CONFIG: CONFIG,
    VITESSES: VITESSES
  });
})(typeof window !== "undefined" ? window : globalThis);
