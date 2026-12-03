(function(root) {
  "use strict";
  const CatInc = root.CatInc = root.CatInc || {};

  // Generic combat (ticket #371). `CONFIG.combat` holds the Fighter base stats,
  // the enemies and the encounter catalogue; adding a combat is a catalogue
  // entry. One saved attempt per encounter id lives in `state.combatEncounters`.
  // Save validation stays in js/core/save.js, which calls `validate`; the views,
  // launch rules and their save/render side effects stay in jeu.js.
  function config() { return CatInc.data.config.CONFIG.combat; }
  function encounter(id) { return Object.prototype.hasOwnProperty.call(config().encounters, id) ? config().encounters[id] : null; }
  function encounterIds() { return Object.keys(config().encounters); }
  function enemy(id) { return Object.prototype.hasOwnProperty.call(config().enemies, id) ? config().enemies[id] : null; }
  function attempt(state, id) { return (state.combatEncounters && state.combatEncounters[id]) || null; }
  const LINES = ["front", "back"];

  // An encounter is cleared once its reward is learned.
  function cleared(state, id) { return state.itemsAppris.includes(encounter(id).rewardId); }
  // The dummy cap rises with every cleared encounter that opens a higher one.
  function trainingCap(state) {
    return encounterIds().reduce(function(cap, id) {
      const raised = encounter(id).trainingMaxLevel;
      return Number.isInteger(raised) && cleared(state, id) ? Math.max(cap, raised) : cap;
    }, CatInc.data.config.CONFIG.combatTraining.beginnerMaxLevel);
  }
  function enemyStats(id) {
    return encounter(id).enemies.map(function(entry) {
      const e = enemy(entry.enemyId);
      return {enemyId: entry.enemyId, line: entry.line, hp: e.hp, attack: e.attack, armor: e.armor, attackSeconds: e.attackSeconds};
    });
  }
  // Learned periodic strikes (Power Strike), read from the canonical perk
  // catalogue: both the period and the factor come from its parameters.
  function periodicAttacks(progress, jobId) {
    const perks = CatInc.perksV2;
    return perks.nodesForJob(jobId).filter(function(node) { return perks.isEffective(progress, node.id); })
      .reduce(function(list, node) {
        return list.concat(node.effects.filter(function(effect) {
          return effect.effectId === "combatPeriodicAttack" && effect.parameters.jobId === jobId;
        }).map(function(effect) { return {every: effect.parameters.every, factor: effect.parameters.factor}; }));
      }, []);
  }
  function snapshot(state, kittyIndex) {
    const kitty = state.kittiesData[kittyIndex];
    const level = kitty.combatProgress.level;
    const fighter = config().fighter;
    const equipment = CatInc.equipment.bonuses(kitty);
    return { kittyIndex: kittyIndex, jobId: kitty.metier, line: "front",
      maxHp: fighter.baseHp + fighter.hpPerLevel * (level - 1),
      attack: fighter.baseAttack + level + equipment.attack
        + CatInc.perksV2.combatAttackBonus(state.perksV2, kitty.metier),
      armor: fighter.armor + equipment.defense,
      attackSeconds: fighter.attackSeconds,
      periodic: periodicAttacks(state.perksV2, kitty.metier) };
  }
  // A new attempt: the team's starting stats and the encounter's enemies.
  function begin(state, id, team) {
    if (!state.combatEncounters) state.combatEncounters = {};
    state.combatEncounters[id] = { elapsed: 0, enemies: enemyStats(id),
      fighters: team.map(function(ki) { return snapshot(state, ki); }) };
    return state.combatEncounters[id];
  }
  // Damage of one hit. Armour is relative: it blocks Armour / (Armour + A) of
  // the hit, A being Attack times the skill's power. Attempts migrated from the
  // former Hollow Tree save keep the subtraction they started with.
  function damage(attack, power, armor, rules) {
    if (rules === "subtraction") return Math.max(1, Math.round(Math.max(1, attack - armor) * power));
    const a = attack * power;
    return Math.max(1, Math.round(a * a / (a + armor)));
  }
  // The first living combatant of the front line, then of the back line.
  function target(side) {
    return side.find(function(c) { return c.hp > 0 && c.line === "front"; })
      || side.find(function(c) { return c.hp > 0; });
  }
  function power(c) {
    return (c.periodic || []).reduce(function(value, p) {
      return c.attacks % p.every === 0 ? Math.max(value, p.factor) : value;
    }, 1);
  }
  const cached = new WeakMap();
  // Replay the deterministic encounter from its immutable starting stats. Only
  // elapsed simulated seconds and explicit abandonment are saved: HP, attack
  // counts, occupation and the result are derived from the same attempt.
  function result(attempt) {
    if (!attempt) return null;
    const prior = cached.get(attempt);
    if (prior && prior.elapsed === attempt.elapsed && prior.abandoned === attempt.abandoned) return prior.value;
    const fighters = attempt.fighters.map(function(f) { return Object.assign({}, f, { id: f.kittyIndex, hp: f.maxHp, attacks: 0 }); });
    const enemies = attempt.enemies.map(function(e, index) {
      return Object.assign({}, enemy(e.enemyId), e, { id: "enemy-" + index, maxHp: e.hp, attacks: 0 });
    });
    const due = function(c) { return c.attackSeconds * (c.attacks + 1); };
    const strike = function(source, side, at) {
      const victim = target(side);
      if (!victim) return null;
      source.attacks++;
      const factor = power(source);
      const hit = damage(source.attack, factor, victim.armor, attempt.rules);
      victim.hp = Math.max(0, victim.hp - hit);
      return { at: at, source: source.id, target: victim.id, damage: hit, power: factor > 1 };
    };
    // `events` lists every hit of the latest resolved instant, so simultaneous
    // attacks all stay visible; `last` remains the final one of them.
    let time = 0, outcome = "running", last = null, events = [];
    // Each hit does at least one damage, so every encounter ends.
    while (outcome === "running") {
      const alive = fighters.concat(enemies).filter(function(c) { return c.hp > 0; });
      const next = Math.min.apply(null, alive.map(due));
      if (next > attempt.elapsed + 1e-9) break;
      time = next;
      events = [];
      // Equal-time attacks resolve in stable team order, then enemy order.
      fighters.forEach(function(f) {
        if (f.hp <= 0 || due(f) > next + 1e-9) return;
        const event = strike(f, enemies, time);
        if (event) { last = event; events.push(event); }
      });
      if (enemies.every(function(e) { return e.hp === 0; })) { outcome = "won"; break; }
      enemies.forEach(function(e) {
        if (e.hp <= 0 || due(e) > next + 1e-9) return;
        const event = strike(e, fighters, time);
        if (event) { last = event; events.push(event); }
      });
      if (fighters.every(function(f) { return f.hp === 0; })) outcome = "lost";
    }
    if (outcome === "running" && attempt.abandoned === true) outcome = "abandoned";
    const value = { outcome: outcome, fighters: fighters, enemies: enemies, last: last, events: events,
      elapsed: outcome === "running" ? attempt.elapsed : time };
    cached.set(attempt, { elapsed: attempt.elapsed, abandoned: attempt.abandoned, value: value });
    return value;
  }
  // Preview only: replay the encounter for the team that would leave now.
  // Nothing is saved, reserved or started.
  function danger(state, id, team) {
    if (!team.length) return null;
    const preview = result({ elapsed: 3600, enemies: enemyStats(id),
      fighters: team.map(function(ki) { return snapshot(state, ki); }) });
    if (preview.outcome !== "won") return { level: "dangerous", label: "Dangerous" };
    const hp = preview.fighters.reduce(function(sum, f) { return sum + f.hp; }, 0);
    const maxHp = preview.fighters.reduce(function(sum, f) { return sum + f.maxHp; }, 0);
    return hp / maxHp >= .5 ? { level: "easy", label: "Easy" } : { level: "close", label: "Close fight" };
  }
  function running(state) {
    return Object.keys(state.combatEncounters || {}).filter(function(id) {
      return result(state.combatEncounters[id]).outcome === "running";
    });
  }
  function occupies(state, kittyIndex) {
    return running(state).some(function(id) {
      return state.combatEncounters[id].fighters.some(function(f) { return f.kittyIndex === kittyIndex; });
    });
  }
  // Convalescence (#401). When an attempt ends, each Fighter rests for the
  // share of the full rest matching the HP lost, so a defeat costs all of it
  // and a clean win nothing. `houseFactor(kittyIndex)` comes from jeu.js (the
  // house's Resident Level Bonus, at least 1); a better house shortens it.
  // The rest is saved as remaining simulated seconds on `combatProgress.rest`
  // and counts down with the encounters, online and during the AFK catch-up.
  function resting(state, kittyIndex) {
    const progress = state.kittiesData[kittyIndex] && state.kittiesData[kittyIndex].combatProgress;
    return progress && Number.isFinite(progress.rest) && progress.rest > 0 ? progress.rest : 0;
  }
  function restSeconds(lostHp, maxHp, factor) {
    const share = Math.min(1, Math.max(0, lostHp / maxHp));
    return config().convalescence.fullSeconds * share / Math.max(1, Number(factor) || 1);
  }
  function startRest(state, resolved, houseFactor, spent) {
    resolved.fighters.forEach(function(f) {
      const progress = state.kittiesData[f.kittyIndex] && state.kittiesData[f.kittyIndex].combatProgress;
      if (!progress) return;
      const factor = typeof houseFactor === "function" ? houseFactor(f.kittyIndex) : 1;
      const seconds = restSeconds(f.maxHp - f.hp, f.maxHp, factor) - (spent || 0);
      if (seconds > 1e-9) progress.rest = seconds; else delete progress.rest;
    });
  }
  // Advance every rest and every running attempt by the same simulated time.
  // A rest that ends or crosses a minute counts as a change for the views.
  function advance(state, dt, houseFactor) {
    if (!Number.isFinite(dt) || dt <= 0) return false;
    const rested = (state.kittiesData || []).reduce(function(changed, kitty) {
      const progress = kitty && kitty.combatProgress;
      if (!progress || !(progress.rest > 0)) return changed;
      const minute = Math.ceil(progress.rest / 60);
      progress.rest -= dt;
      if (progress.rest <= 1e-9) { delete progress.rest; return true; }
      return changed || Math.ceil(progress.rest / 60) !== minute;
    }, false);
    return running(state).reduce(function(changed, id) {
      const current = state.combatEncounters[id];
      const reached = current.elapsed + dt;
      current.elapsed = Math.min(3600, reached);
      const resolved = result(current);
      if (resolved.outcome === "running") return changed;
      current.elapsed = resolved.elapsed;
      startRest(state, resolved, houseFactor, reached - resolved.elapsed);
      return true;
    }, rested);
  }
  // Retreat from a running attempt; the result stays to be confirmed and the
  // Fighters rest for the HP already lost.
  function abandon(state, id, houseFactor) {
    if (result(attempt(state, id))?.outcome !== "running") return false;
    state.combatEncounters[id].abandoned = true;
    startRest(state, result(state.combatEncounters[id]), houseFactor, 0);
    return true;
  }
  function claim(state, id) {
    const resolved = result(attempt(state, id));
    if (!resolved || resolved.outcome === "running") return false;
    const rewardId = encounter(id).rewardId;
    if (resolved.outcome === "won" && !cleared(state, id)) {
      if (!state.itemsAcquis.includes(rewardId)) state.itemsAcquis.push(rewardId);
      state.itemsAppris.push(rewardId);
    }
    delete state.combatEncounters[id];
    return true;
  }

  const isObject = function(v) { return !!v && typeof v === "object" && !Array.isArray(v); };
  const hasKeys = function(v, keys) {
    return Object.keys(v).length === keys.length && keys.every(function(k) { return Object.prototype.hasOwnProperty.call(v, k); });
  };
  const intIn = function(v, min, max) { return Number.isInteger(v) && v >= min && v <= max; };
  function combatJobs() {
    return Object.keys(CatInc.data.content.METIERS).filter(function(id) { return CatInc.data.content.METIERS[id].combat; });
  }
  // Structure and plausible bounds only: no balance value is frozen here, so
  // retuning an encounter never invalidates a save that holds an attempt.
  function validate(value, kitties, id) {
    if (value === undefined || value === null) return true;
    if (!encounter(id) || !isObject(value)
        || Object.keys(value).some(function(k) { return !["elapsed", "fighters", "enemies", "abandoned", "rules"].includes(k); })
        || !Number.isFinite(value.elapsed) || value.elapsed < 0 || value.elapsed > 3600
        || (value.abandoned !== undefined && value.abandoned !== true)
        || (value.rules !== undefined && value.rules !== "subtraction")
        || !Array.isArray(value.enemies) || !value.enemies.length || value.enemies.length > 20
        || !Array.isArray(value.fighters) || !value.fighters.length) return false;
    const enemiesValid = value.enemies.every(function(e) {
      return isObject(e) && hasKeys(e, ["enemyId", "line", "hp", "attack", "armor", "attackSeconds"])
        && typeof e.enemyId === "string" && !!enemy(e.enemyId) && LINES.includes(e.line)
        && intIn(e.hp, 1, 100000) && intIn(e.attack, 1, 100000) && intIn(e.armor, 0, 100000)
        && Number.isFinite(e.attackSeconds) && e.attackSeconds >= .1 && e.attackSeconds <= 60;
    });
    if (!enemiesValid) return false;
    const jobs = combatJobs();
    if (value.fighters.length > jobs.length) return false;
    const contract = CatInc.perksV2.effectContract.combatPeriodicAttack.parameters;
    const seenCats = new Set(), seenJobs = new Set();
    return value.fighters.every(function(f) {
      if (!isObject(f) || !hasKeys(f, ["kittyIndex", "jobId", "line", "maxHp", "attack", "armor", "attackSeconds", "periodic"])
          || !Number.isInteger(f.kittyIndex) || f.kittyIndex < 0 || !kitties[f.kittyIndex]
          || seenCats.has(f.kittyIndex) || !jobs.includes(f.jobId) || seenJobs.has(f.jobId) || !LINES.includes(f.line)
          || !intIn(f.maxHp, 1, 100000) || !intIn(f.attack, 1, 200000) || !intIn(f.armor, 0, 100000)
          || !Number.isFinite(f.attackSeconds) || f.attackSeconds < .1 || f.attackSeconds > 60
          || !Array.isArray(f.periodic) || f.periodic.length > 10
          || !f.periodic.every(function(p) {
            return isObject(p) && hasKeys(p, ["every", "factor"])
              && intIn(p.every, contract.every.minimum, contract.every.maximum)
              && Number.isFinite(p.factor) && p.factor > contract.factor.exclusiveMinimum && p.factor <= contract.factor.maximum;
          })) return false;
      seenCats.add(f.kittyIndex); seenJobs.add(f.jobId);
      return true;
    });
  }

  // Saves from before #371 hold one `hollowTreeEncounter`, validated by its own
  // original rules. It becomes the "hollowTree" attempt with the same starting
  // stats and the subtraction it started with, so a running battle or an
  // unclaimed result replays exactly as before.
  const LEGACY = Object.freeze({ encounterId: "hollowTree", enemyId: "woodlandRat",
    enemyStats: Object.freeze({hp:36, attack:7, defense:1, attackSeconds:2.5}) });
  function validLegacy(old, kitties) {
    if (typeof old !== "object" || Array.isArray(old) || !old
        || Object.keys(old).some(function(k) { return !["elapsed", "fighters", "abandoned", "enemyStats"].includes(k); })
        || !Number.isFinite(old.elapsed) || old.elapsed < 0 || old.elapsed > 3600
        || (old.abandoned !== undefined && old.abandoned !== true)
        || !Array.isArray(old.fighters) || !old.fighters.length) return false;
    const stats = old.enemyStats;
    if (stats !== undefined && (!isObject(stats) || Object.keys(stats).length !== 4
        || !intIn(stats.hp, 1, 1000) || !intIn(stats.attack, 1, 100000) || !intIn(stats.defense, 0, 100000)
        || !Number.isFinite(stats.attackSeconds) || stats.attackSeconds < .1 || stats.attackSeconds > 60)) return false;
    const jobs = combatJobs();
    if (old.fighters.length > jobs.length) return false;
    const seenCats = new Set(), seenJobs = new Set();
    return old.fighters.every(function(f) {
      if (!isObject(f) || Object.keys(f).length !== 7
          || !Number.isInteger(f.kittyIndex) || f.kittyIndex < 0 || !kitties[f.kittyIndex]
          || seenCats.has(f.kittyIndex) || !jobs.includes(f.jobId) || seenJobs.has(f.jobId)
          || !intIn(f.maxHp, 1, 100000) || !intIn(f.attack, 1, 200000) || !intIn(f.defense, 0, 100000)
          || f.attackSeconds !== 2 || ![1, 1.5].includes(f.powerStrike)) return false;
      seenCats.add(f.kittyIndex); seenJobs.add(f.jobId);
      return true;
    });
  }
  // Returns the save data with `combatEncounters` in place of a valid legacy
  // attempt, or unchanged when the legacy field is malformed (import then
  // rejects it) or collides with an existing `combatEncounters`.
  function migrateLegacySave(data) {
    if (!isObject(data) || !Object.prototype.hasOwnProperty.call(data, "hollowTreeEncounter")) return data;
    const old = data.hollowTreeEncounter;
    const next = Object.assign({}, data);
    delete next.hollowTreeEncounter;
    if (old === null || old === undefined) return next;
    if (data.combatEncounters !== undefined || !Array.isArray(data.kittiesData) || !validLegacy(old, data.kittiesData)) return data;
    const stats = old.enemyStats || LEGACY.enemyStats;
    const migrated = { elapsed: old.elapsed, rules: "subtraction",
      enemies: [{ enemyId: LEGACY.enemyId, line: "front", hp: stats.hp, attack: stats.attack, armor: stats.defense,
        attackSeconds: stats.attackSeconds }],
      fighters: old.fighters.map(function(f) {
        return { kittyIndex: f.kittyIndex, jobId: f.jobId, line: "front", maxHp: f.maxHp, attack: f.attack,
          armor: f.defense, attackSeconds: f.attackSeconds,
          periodic: f.powerStrike > 1 ? [{ every: 3, factor: f.powerStrike }] : [] };
      }) };
    if (old.abandoned === true) migrated.abandoned = true;
    next.combatEncounters = {};
    next.combatEncounters[LEGACY.encounterId] = migrated;
    return next;
  }

  CatInc.combat = Object.freeze({ encounter: encounter, encounterIds: encounterIds, enemy: enemy, attempt: attempt,
    cleared: cleared, trainingCap: trainingCap, enemyStats: enemyStats, snapshot: snapshot, begin: begin,
    damage: damage, result: result, danger: danger, running: running, occupies: occupies, advance: advance,
    resting: resting, restSeconds: restSeconds,
    abandon: abandon, claim: claim, validate: validate, migrateLegacySave: migrateLegacySave });
})(typeof window !== "undefined" ? window : globalThis);
