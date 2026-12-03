(function(root) {
  "use strict";

  const CatInc = root.CatInc = root.CatInc || {};
  CatInc.data = CatInc.data || {};

  const release0034Categories = Object.freeze([
      Object.freeze({
        label: "New Features",
        changes: Object.freeze([
          "The top resource bar can now be customized with persistent resource favorites and a T2+ preset.",
          "Mobile Exploration now opens selected zones in a dedicated Campaigns or Scoutings workspace after a compact map preview."
        ])
      }),
      Object.freeze({
        label: "Balancing",
        changes: Object.freeze([
          "Explorator reward perks now reach 40% Double chance and a conditional 30% Triple chance.",
          "Wood Builder BOX BOOST now adds 5% per Cardboard Box instead of compounding multiplicatively.",
          "Gang Leader Daily Boost perks now cost 3 and 5 Canned Cat Food, while the first Supermarket campaign grants 2.",
          "Bernardo's Manual Focus power upgrades now cost 2 and 4 Canned Cat Food, with 60 seconds of capacity and 2 seconds per click."
        ])
      }),
      Object.freeze({
        label: "Quality of Life",
        changes: Object.freeze([
          "The top resource rail now uses larger desktop icons, a compact two-row mobile layout and fixed Cat, Bird and management controls.",
          "Manual Focus remains active across tabs and updates Gathering, Processing, full-cycle timing and production projections while active.",
          "Manual Focus text, active outlines and animations are clearer and smoother.",
          "House, Facilities and Inventory explanations now open from compact contextual help buttons.",
          "Daily scouting Canned Cat Food stocks now reset at Paris midnight independently from Daily Quests.",
          "Recruiting details hide Wood and Stone House bonuses until the corresponding House family is unlocked.",
          "JOBLESS remains hidden in Gang until the Job Center is built.",
          "Cat portraits are now centered safely inside circular badges throughout the game.",
          "Long presses no longer select or open game icons on mobile.",
          "Release dates are now displayed in the launch notes and Settings changelog."
        ])
      }),
      Object.freeze({
        label: "Bug Fixes",
        changes: Object.freeze([
          "A Cat can no longer be assigned to more than one action, and conflicting legacy assignments are repaired when a save loads.",
          "Daily Quests now unlock only after The Daily Purpose is fully learned, and recipe objectives display their required family.",
          "The Explorations unlock notification now appears at 8 Cats instead of 6.",
          "The Houses unlock notification no longer repeats whenever Plank stock returns from 0 to 1.",
          "The Exploration fog animation no longer jumps after changing tabs or selecting a zone.",
          "Bird, Catch, Recruit and Book mini-games now share a mobile-safe foreground runtime that prevents duplicate animation loops and reduces severe iOS frame drops."
        ])
      }),
      Object.freeze({
        label: "Other",
        changes: Object.freeze([
          "Story dialogue now gives Bernardo, Mochi and Luna clearer personalities and more natural conversations.",
          "Undiscovered mobile zones no longer reveal their internal identifier before exploration.",
          "The Laboratory now uses its dedicated building artwork in Facilities."
        ])
      })
  ]);

  const release0036Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Mobile Exploration now lets players open a scouting reward summary directly from the map and claim all accumulated loot for the selected zone."
      ])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Work All now uses the compact Tier and resource-icon view, leaving room for each worker's name and level.",
        "Mobile Work manager cards now place Gathering and Processing side by side, with the remove control at the top right.",
        "Gang activity labels now show only the mission type and map zone, such as Scouting: D1.",
        "Job information popups open above their mobile action when space allows, keeping the training button accessible.",
        "The AFK return flow refreshes the page once after the summary is prepared, so players receive the latest published version automatically.",
        "Tab changes and live recipe progress now use lighter, coalesced updates on mobile while mini-games keep their foreground animation lifecycle."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "The mobile map no longer shows faint grid lines caused by fractional artwork and fog-mask edges.",
        "Map scouting indicators now display the total number of loot units available, using 99+ for larger pools."
      ])
    }),
    Object.freeze({
      label: "Other",
      changes: Object.freeze([])
    })
  ]);

  const release0037Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Returning from an AFK period now checks the published version without cache and reloads only when an update is actually available."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Map selection outlines, locks and unknown-zone markers are visible again above the fog layer."
      ])
    }),
    Object.freeze({
      label: "Other",
      changes: Object.freeze([])
    })
  ]);

  const release0038Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "A development-only Base Camp prototype now supports manual building and decoration placement plus connected road painting on a 20 by 30 grid."
      ])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Release notes and changelog history now hide categories that contain no listed changes."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([])
    }),
    Object.freeze({
      label: "Other",
      changes: Object.freeze([])
    })
  ]);

  const release0039Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "The Base Camp now drives early progression: repair the Sawmill, produce Planks, expand Cat capacity, clear Junk, restore workshops and build the Operations Table to unlock Exploration.",
        "Camp repairs, construction, upgrades and Junk clearing now finish in a ready state that the player validates, including after an offline return.",
        "Camp Junk now has access rules, Cat-level requirements and occasional visible resource finds that support the opening progression.",
        "Camp Appeal now controls visitor arrival speed, while connected housing controls how many Cats can join the gang.",
        "Manual Focus can now accelerate active Camp repairs, construction, upgrades and Junk clearing."
      ])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "Visitor arrival now uses the original rising recruitment curve divided by the Camp Appeal multiplier, making early recruits progressively more demanding.",
        "Decorations contribute Appeal only when their Camp area is reachable; player-built structures do not block that connection.",
        "Bernardo no longer contributes worker or Explorator bonuses and starts with no Prestige bonus at level 0."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Completed Camp actions and recruitable visitors now use a stronger green target aura and can be validated directly from their portrait.",
        "The Camp top bar now shows Cats, capacity and Appeal, while Cat markers can be hidden when a clearer map view is needed.",
        "Mobile Camp controls stay reachable at the bottom, pinch zoom follows the two-finger target and the camera can pan across both axes.",
        "The Appeal breakdown now opens above the Camp instead of being clipped by the map."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Junk and damaged workshops can no longer be selected through inaccessible terrain.",
        "Completed offline Junk actions no longer trap their assigned Cat.",
        "Camp elements with an active Camp action can no longer be moved until that action is resolved.",
        "The Bird event is available only when its Tree is reachable, and its Manual Focus reward is visible again."
      ])
    }),
    Object.freeze({
      label: "Other",
      changes: Object.freeze([
        "Bernardo now supervises the Camp from the roof instead of acting as a worker, with updated guidance and progression dialogue."
      ])
    })
  ]);

  const release0040Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Repairing the Sawmill now starts a guided Camp-to-Work tutorial that assigns Mochi and Luna before introducing the next visitor.",
        "Validated character expressions can now appear as speaker-specific portraits in story dialogue."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Manual Focus can now be activated directly on a Cat assigned to Camp construction.",
        "Camp Build categories now use recognizable game artwork instead of placeholder symbols.",
        "Idle Cats display a small local sleep marker, while working Cats and Bernardo remain visually active.",
        "The first Bird appears at its Tree and now explains that later catches will be less forgiving.",
        "Early story conversations have been rewritten with a more natural, playful voice for Bernardo, Mochi and Luna."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Resources found beneath cleared Junk now remain visible on the ground and are collected exactly once when clicked.",
        "In-progress Camp construction now keeps its paid cost and timer correctly after reloading the game.",
        "The Sawmill tutorial now resumes from its saved step without duplicating assignments or visitor arrival.",
        "Character portraits and expressions preserve cleaner transparent edges and locked facial details."
      ])
    }),
    Object.freeze({
      label: "Other",
      changes: Object.freeze([
        "Camp construction and upgrade costs now use one validated gameplay catalogue, keeping displayed quotes and runtime payments aligned."
      ])
    })
  ]);

  const release0035Categories = Object.freeze([
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Mobile Exploration now returns to the map when the Explorations tab or the zone Explore action is opened again.",
        "Exploration headers now expose their description through the same contextual help button used by other game panels.",
        "Mobile panels now share consistent horizontal margins, full available width and spacing below navigation rails.",
        "Facilities gains mobile Jobs, Train and Lab subtabs as each specialized building becomes available.",
        "The Training Center now opens directly in Facilities, with a compact mobile Cat picker replacing the long inline roster.",
        "Multi-resource building costs now wrap as complete resource groups on narrow mobile screens.",
        "The AFK summary now uses the game's interface and resource artwork instead of emojis."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "The Tutorial completion acknowledgement now appears even when Daily Purpose has not been learned yet.",
        "The Houses tab no longer creates a horizontal scrollbar on narrow mobile screens.",
        "Exploration assignment cards now stay aligned when the first slot carries the required Explorator label."
      ])
    })
  ]);

  const release0042Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Camp actions now use compact assignment panels with clear duration, level, material tier and Cat-slot information.",
        "Explored neighboring gardens now expand the Camp view and can be opened through dedicated two-Cat access projects.",
        "Junk may reveal resources on the ground, which must be collected before that cell can be used again."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "The opening Camp progression now guides the first Cardboard Box, the path to the Catchen and early production without lengthy explanations.",
        "Camp production buildings can assign recipes and Cats directly from their map panels.",
        "Resource storage limits are visible in the top bar and full resources are highlighted.",
        "The Camp now scales more naturally across desktop and mobile screens and uses refreshed houses and riverbank artwork."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Tutorial steps now survive reloads, block unrelated actions and update their highlighted target immediately without requiring a refresh.",
        "Buildings and Camp action popups now stay above neighboring-property layers and inaccessible buildings cannot be repaired early.",
        "Multi-Cat Junk, construction, repair and access projects now enforce their exact Cat requirements.",
        "Camp rewards, shore artwork, house framing and Bernardo's supervisor portrait now render in their intended positions."
      ])
    })
  ]);

  const release0041Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Eligible Camp buildings can now carry reusable colored stickers that remain aligned with their authored surface as the building rotates.",
        "The Small Storage Shed now ships with its functional storage symbol, while decorative building stickers remain reserved for a future reward."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Camp asset colors can now be tuned locally before rendering without spending AI tokens or creating extra variations.",
        "Manual Focus now updates the remaining time shown beneath Cats working on Camp construction, repair, upgrades and Junk clearing."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Manual Focus now accelerates the authoritative Camp job instead of a temporary display copy.",
        "Building stickers now follow every building rotation consistently in both the Camp preview and the game."
      ])
    })
  ]);

  const release0043Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Job Center, Training Center and Laboratory now carry a dedicated Jobs emblem that follows their Camp orientation."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Story conversations now provide a clear touch-friendly continue button.",
        "Stories replayed from Logs now close safely without repeating their original progression action."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Release notes now wait for guided Camp interactions to finish instead of interrupting the active tutorial.",
        "Camp asset access cells now stay aligned when an authored building footprint is resized."
      ])
    })
  ]);

  const release0044Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "The Job Center now uses its compact 2 by 2 Revision 7 artwork in all four Camp orientations."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Existing Camp layouts now normalize the Job Center to its live 2 by 2 footprint while preserving its position and orientation."
      ])
    }),
    Object.freeze({
      label: "Other",
      changes: Object.freeze([
        "Dialogs, Logs, notifications and the changelog now use dedicated interface modules with the same player behavior.",
        "Catchen Tier 2, Basic Fabric and Flames authoring assets are now approved in the Camp Studio for future use."
      ])
    })
  ]);

  const release0045Categories = Object.freeze([
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Settings now remains available during guided Camp interactions and returns you to the same tutorial step when closed."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Guided Camp interactions now recover missing or hidden targets instead of leaving the interface locked.",
        "The Sawmill tutorial now restores its Work action and avoids trapping Cat assignment when no eligible Cat is available."
      ])
    })
  ]);

  const release0046Categories = Object.freeze([
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Guided Camp targets such as the Sawmill now respond to a normal tap without accidentally starting Edit mode.",
        "Completed or cancelled Camp taps now release their long-press state cleanly after pointer capture."
      ])
    })
  ]);

  const release0047Categories = Object.freeze([
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "A single Sawmill tap now keeps its Work action visible and usable when the guided tutorial advances to the next step."
      ])
    })
  ]);

  const release0048Categories = Object.freeze([
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Guided Camp tutorials now follow completed game actions without blocking normal taps, Settings or Camp gestures."
      ])
    })
  ]);

  const release0049Categories = Object.freeze([
    Object.freeze({
      label: "Other",
      changes: Object.freeze([
        "An opt-in Camp production-panel diagnostic is available for device troubleshooting without changing normal gameplay."
      ])
    })
  ]);

  const release0050Categories = Object.freeze([
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Camp production panels now stay inside the visible mobile viewport when browser bars, scrolling or orientation reduce the usable screen area."
      ])
    })
  ]);

  const release0051Categories = Object.freeze([
    Object.freeze({
      label: "Other",
      changes: Object.freeze([
        "An opt-in Camp touch diagnostic now records real pointer and click targets on mobile devices for BUG-MOBILE-TAP-001 investigation."
      ])
    })
  ]);

  const release0052Categories = Object.freeze([
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "A first touch on a Camp building now opens only its panel; Work requires a separate explicit touch, regardless of where the building was tapped."
      ])
    })
  ]);

  const release0053Categories = Object.freeze([
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "The Sawmill tutorial now enforces its intended job order and safely resumes existing games whose production setup is already ahead."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Production buildings are now permanent: they can still be moved or rotated, but can no longer be deleted."
      ])
    }),
    Object.freeze({
      label: "Other",
      changes: Object.freeze([
        "An opt-in mobile input diagnostic is available for investigating unreliable taps on iPhone Safari."
      ])
    })
  ]);

  const release0062Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "The Camp now includes the final Studio-approved Catchen Tier 2, Market Stall and Operation Table artwork and placement data."
      ])
    }),
    Object.freeze({
      label: "Other",
      changes: Object.freeze([
        "Approved Cat portrait expressions are now carried into releases automatically from their current live portrait rig."
      ])
    })
  ]);

  const release0063Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Cannelle can now join the Camp, open her Market Stall and sell a growing selection of useful supplies.",
        "The repaired Operation Table now leads into the first expedition, with its story and progression tracked from the Studio catalog.",
        "Camp decorations now include the Small Fountain and the upgraded Cardboard Box artwork."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Early Camp progression now explains repairs, construction and Work boosts more clearly, including persistent indicators across tabs.",
        "Dialogue and story content now comes from the governed Studio catalog so authored updates remain consistent in game."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Early-progression saves now recover safely when the first Cardboard Box, Sawmill or Operation Table is missing or ahead of its expected step."
      ])
    })
  ]);

  const release0064Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Camp buildings now use canonical Studio-authored upgrade tiers and progression rules.",
        "Cat Houses now let residents be assigned or swapped directly from the Camp.",
        "Neighbor plots now reveal through governed access paths with visible boundary fences."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Jobs and Camp actions now use clearer icons and ready-state alerts.",
        "Camp placement now supports irregular building footprints more faithfully."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Professions now apply only after their job is validated.",
        "Neighbor fog and boundary fences now stay consistent as access changes."
      ])
    })
  ]);

  const release0068Categories = Object.freeze([
    Object.freeze({
      label: "Other",
      changes: Object.freeze([
        "A query-gated mobile diagnostic report can now capture bounded input, action and rendering evidence for real-iPhone investigations without affecting normal play."
      ])
    })
  ]);

  const release0069Categories = Object.freeze([
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Story dialogue body taps and Camp placement controls now activate reliably on iPhone when WebKit omits the compatibility click."
      ])
    })
  ]);

  const release0070Categories = Object.freeze([
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Completed Camp task controls now validate reliably with one tap on iPhone, while completed task claims avoid redundant structural interface renders."
      ])
    })
  ]);

  const release0071Categories = Object.freeze([
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Current Camp house construction saves now validate against their actual paid costs and construction rank, while older Cardboard Box saves remain compatible."
      ])
    })
  ]);

  const release0072Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Camp tasks can now force-reassign Cats from replaceable Work roles while preserving protected activities.",
        "The first Catnip Salad now starts a guided Chef's Kiss feeding tutorial through Mochi's permanent bonus."
      ])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "The Job Center now costs 10 Pebble Bricks and 2 Basic Wood Planks."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Jobs and its facility sections now appear only after their corresponding Camp buildings are complete.",
        "Deleting a completed Camp building now requires confirmation and previews its 50% paid-cost refund."
      ])
    })
  ]);

  const release0073Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Job perk trees now use the governed Perks V2 system, with learned progress preserved in saves and effects applied consistently across Recruiting, Work, Camp and Exploration.",
        "Cardboard Boxes and Wood Cathouses now include their next functional and visual tiers, with Studio-approved Camp artwork."
      ])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "Builder, Gang Leader and Explorator perks now follow their canonical governed effects, costs and prerequisites."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Perk trees now present clearer governed nodes and connectors, while unavailable capabilities stay locked until their perk is learned.",
        "Camp visuals now use only explicitly approved live revisions and their declared tier fallback."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Camp construction speed, housing capacity and Exploration assignment now resolve through one authoritative perk state after saving and loading."
      ])
    })
  ]);

  const release0074Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "The Camp Editor Terrain Junk palette now includes every current Live Studio Junk family, including approved derived variants."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Camp Junk now keeps its canonical Down-facing artwork and no longer exposes an inapplicable rotation control."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Cannelle's Market Stall unlock now follows her canonical tenth-recruit story milestone."
      ])
    })
  ]);

  const release0067Categories = Object.freeze([
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "Bird Work Boost now multiplies production by 5.",
        "Wood Cathouse comfort now amplifies only the level-derived action-speed bonus."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Available Cats are now ordered by their real effectiveness for Work, Camp and Exploration assignments.",
        "Camp action icons and Bernardo level-bonus details are now clearer and more consistent."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Exploration rewards can now be claimed partially when storage has room for only some items.",
        "Wood Cathouse construction now follows the canonical paid-cost recovery and placement flow."
      ])
    })
  ]);

  const release0066Categories = Object.freeze([
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "Updated the Job Center build cost."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Fixed mobile Operation Table repositioning by using the shared building long-press Edit flow."
      ])
    })
  ]);

  const release0065Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Camp actions now become faster with Cat levels, and assigned House residents share their comfort bonus.",
        "The Wood Cathouse now follows the canonical Camp House placement, assignment and validation flow."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Camp editing, Cat assignment states and ready-to-learn books now provide clearer mobile feedback.",
        "Camp tasks with multiple Cats now show every assigned worker."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Cats assigned to another activity can no longer be selected for a conflicting Camp action.",
        "The first real Basic Wood Plank now announces the Wood Cathouse through Bernardo's persistent dialogue without repeating after reload."
      ])
    })
  ]);

  const release0061Categories = Object.freeze([
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Stories replayed from Logs are now read-only and return cleanly to the Stories list.",
        "Release notes no longer interrupt onboarding and remain available manually from Settings."
      ])
    })
  ]);

  const release0060Categories = Object.freeze([
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Settings now stays inside the useful mobile viewport, with every control reachable on smaller screens."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Camp taps now open Repair reliably without the same touch immediately closing the new window.",
        "Quick Repair now receives its own touch instead of passing it through to the building underneath."
      ])
    })
  ]);

  const release0059Categories = Object.freeze([
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Manual Focus now keeps up with rapid taps on iPhone, and dialogue cards respond across their intended surface."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Sawmill Cat removal now becomes available immediately after its tutorial step, and Manual Focus feedback stays visible near the top of the Camp."
      ])
    })
  ]);

  const release0058Categories = Object.freeze([
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Camp touch interactions are now consistent: production panels dismiss safely, quick dialogues respond across their card, inert obstacles no longer capture taps, and existing Cardboard Boxes rotate correctly."
      ])
    })
  ]);

  const release0057Categories = Object.freeze([
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Touch controls now accept Safari's signed pointer identities, so taps remain reliable even when iPhone Safari omits the final click."
      ])
    })
  ]);

  const release0056Categories = Object.freeze([
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Touch controls now activate reliably even when iPhone Safari omits the final click, without allowing a delayed click to activate a newly opened panel."
      ])
    })
  ]);

  const release0055Categories = Object.freeze([
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Camp building taps now complete reliably on iPhone Safari when WebKit reports the final touch-generated click as a mouse click."
      ])
    })
  ]);

  const release0076Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Camp Level is now derived from functional buildings, shown in the Camp profile and added to Appeal.",
        "The new Camp Profile combines the Camp name, recruited-Cat avatar, Level, Cats and Appeal in one compact HUD capsule."
      ])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "The East garden passage now costs 20 Tier 2 Rock Bricks, requires two Level 10 Cats and takes five hours."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Camp Access Build now opens its Cat assignment panel directly without an intermediate menu.",
        "Camp Cat portraits now scale with world zoom and use a smaller reference size while keeping status markers aligned."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Recruitment paw trails now use complete single-image footprints and end without a residual halo."
      ])
    }),
    Object.freeze({
      label: "Other",
      changes: Object.freeze([])
    })
  ]);

  const release0075Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Job Center Tier 2 now replaces the former Training Center, with a larger upgrade footprint and advanced job training on the same building.",
        "Learning a Perk is now a timed Cat action whose duration follows its Cat Food cost.",
        "Camp Trails now form automatic visual joins with building entrances."
      ])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Camp upgrade tasks now show the real current building visual instead of a generic icon.",
        "Camp build and upgrade panels now preview gameplay effects before resources are committed.",
        "Camp timed work now groups Cats around one clear target-owned progress display.",
        "Access work now uses one clean task panel without a detached obstacle frame.",
        "Manual Focus on Camp work now uses compact inline feedback without the old popup.",
        "The mobile top bar now keeps Cats, Appeal and storage summaries compact and readable.",
        "Bernardo now teaches that Manual Focus can accelerate supported Camp construction work."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Backgrounded production, Scouting and timers now obey the reduced AFK progression law exactly once instead of advancing at full speed.",
        "Recruit Speed from Appeal and Recruiter perks now shortens visitor arrival time without changing the Purrsuasion cursor.",
        "Scouting no longer offers an empty reward claim after a failed run.",
        "Camp costs now show resource Tier badges from the resource itself.",
        "Recruitment paw trails now stay unclipped on narrow screens and use a consistent final footprint.",
        "Camp-full guidance now recommends any connected House instead of only a Cardboard Box.",
        "The obsolete Tutorial Complete popup and its orphaned saved state have been removed.",
        "The Wood Cathouse now renders without roof clipping and retains its approved warm color treatment."
      ])
    }),
    Object.freeze({
      label: "Other",
      changes: Object.freeze([])
    })
  ]);

  const release0077Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Cannelle's Level 10 shop now offers the Cardboard Litterbox Blueprint through the normal purchase and study flow.",
        "Cannelle's Bargain now challenges Bernardo to five-round supplier duels with persistent silver Tokens and a shared three-hour cooldown.",
        "Settings now includes a persistent Cat portrait size control for the Camp."
      ])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "Camp Level thresholds now follow the current Studio-authored balance, starting at 3 Camp XP."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Opening Camp Profile no longer focuses the Camp name field or summons the mobile keyboard."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Camp houses now use matching window colors, refreshed facade bushes and one continuous grass-to-shoreline transition.",
        "Camp Cat portraits now use a smaller mobile baseline while preserving proportional zoom and desktop sizing."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0079Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Daily Quests now appear in a dedicated collapsible Camp HUD after The Daily Purpose is learned."
      ])
    }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Core runtime panels now use a consistent semantic typography scale across desktop and mobile.",
        "Desktop navigation labels remain fully readable in a wider rail while mobile keeps its bottom navigation.",
        "Ordinary runtime actions, modal controls and panel spacing now share clearer touch-friendly sizing and states.",
        "Jobs now unifies Training and Specialization in one workspace with a larger scrollable Perk tree.",
        "Camp structures now use geometry-authored directional grounding shadows for stronger depth and placement."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Campaign reward cards now show every exact reward, and Campaign claims can exceed storage capacity once so progression never stalls.",
        "Buildings being upgraded now keep their target Tier visual and footprint throughout construction and after reload.",
        "Moving upgraded Camp buildings now preserves their built Tier footprint, artwork and collision geometry."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0080Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "The Camp ground now uses a seamless illustrated grass foundation with stable, naturally distributed tufts."
      ])
    }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Camp structures and Junk now use consistent authored grounding with coherent physical contact, direction and shoreline overflow."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Perk learning now survives rerenders and reloads, keeps its selected Perk visible and correctly occupies Bernardo or another eligible Cat.",
        "Stylish Gang surfaces no longer recolor canonical controls and images or add a duplicate inner border to Cat cards.",
        "Authored Camp shadows now render above Trails and building joins while physical assets remain above the shadows.",
        "Wood Cathouse Tier 1 now keeps its complete roof silhouette and safe transparent framing in every direction."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0081Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({ label: "Quality of Life", changes: Object.freeze([]) }),
    Object.freeze({ label: "Bug Fixes", changes: Object.freeze([]) }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0082Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({ label: "Quality of Life", changes: Object.freeze([]) }),
    Object.freeze({ label: "Bug Fixes", changes: Object.freeze([]) }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0083Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({ label: "Quality of Life", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Bernardo now remains available in the specialization picker while supervising the Camp."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0101Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Camp Level rewards now unlock permanent construction and repair speed bonuses, with a celebration when the Camp levels up.",
        "Constructed Paths now connect into continuous paved surfaces with dedicated corners, junctions and edges."
      ])
    }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "The opening Camp tutorial reaches its first interactions faster and gives clearer guidance when Junk blocks progress.",
        "Camp editing is cleaner: the grid stays hidden outside edit mode, Level rewards are easier to inspect and building controls remain stable.",
        "Naya's Inn, Manual Focus and the AFK return summary now use more compact, clearer status information."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Camp zoom, scrolling, upgrade feedback and Repair controls now remain stable across structural updates.",
        "Exploration demo house campaigns now stay available as intended and preserve compatible save progress."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0102Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "The third visitor now approaches after 30 seconds, and an early Camp Junk reward grants 2 Cardboard Planks.",
        "Camp Level 6 now also grants 1 Appeal, while Level 12 unlocks the Stone Paved Path."
      ])
    }),
    Object.freeze({ label: "Quality of Life", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Camp category icons and runtime artwork now follow their current Live Studio revisions, preventing retired assets from going missing after publication."
      ])
    }),
    Object.freeze({
      label: "Other",
      changes: Object.freeze([
        "Early Sawmill conversations have received another dialogue polish pass."
      ])
    })
  ]);

  const release0107Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Paw Print Diary: each day you complete every Daily Quest adds a paw print, and every 3 paw prints give Canned Cat Food (more with the Daily Reward perks)."
      ])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "Offline progress now runs at 50% efficiency for up to 10 hours, instead of 20% for up to 4 hours.",
        "Mission success chances follow a new curve: a team at a quarter of the difficulty or less cannot succeed, and a team matching the difficulty always succeeds.",
        "Each failed Zone Exploration or Campaign now multiplies the final chance by 1.1, up to ×1.3 after three failures.",
        "Cat levels follow a new XP curve: the first levels stay quick, later levels take much longer, and there is no longer a level 100 limit.",
        "Supermarket and Gas Station Scoutings now give at most 1 Canned Cat Food per day.",
        "Each new House now costs more (growth ×1.8); House Optimization lowers it to ×1.7, then ×1.65."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Mission chances show the retry bonus in green, with a tooltip explaining the calculation.",
        "The World Map shows only the zones you discovered: undiscovered regions stay in the fog and unexplored zones keep their description hidden.",
        "Many redundant hints and status texts were removed for a cleaner interface.",
        "The game does less screen work every tick, for smoother play."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "The World Map no longer bounces while zooming.",
        "A stopped Combat training is now shown correctly after reloading.",
        "Cannelle and Naya scenes now show the right details."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0106Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Explore now has a World Map: after finding the Compass and claiming the Navigate through the woods reward, travel between regions and visit the new Woodland Entrance.",
        "Meet Bramble at the Training clearing and train your first Fighter at the Job Center.",
        "Fighters earn Combat XP and Combat Levels by practising on the Training clearing dummies, separately from their general level.",
        "Searching the Woodland cabin recovers the plans for the Foundry, Tannery and Forge.",
        "The Foundry turns Recovered Metal into Metal Ingots, and the Tannery turns Recovered Hides into Leather and Leather Protection.",
        "The Forge crafts Paired Daggers, and the Fighter can equip a weapon and a protection.",
        "The Fighter has its own perk tree, with requirements based on Combat Level.",
        "The first combat awaits at the Hollow Tree: victory unlocks Reinforced Daggers and the next training exercise.",
        "A new Activities view in Explore gathers active, ready and discovered places from every region, with direct access to each.",
        "Neighbourhood trash Scoutings now change when their household moves out, including a new departure at 20 Cats."
      ])
    }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "The Garden Tree now glows while a Bird is waiting.",
        "Waiting Visitors no longer show a misleading question mark; the Visitor itself is the interaction.",
        "Purrsuasion feedback now separates dialogue choice quality from timing performance.",
        "Combat shows smooth gauges, readable hits and a danger preview.",
        "The World Map shows region thumbnails along a trail, the Cats present in each region, and zoom.",
        "Exploration, Camp and Perks fog now renders with a smoother animated effect.",
        "Camp scrolling, animations and mini-games run more smoothly, especially in Firefox and on Android.",
        "Game artwork now loads faster as lighter WebP images."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Long absences are now always counted as normal AFK time instead of resolving oversized Scouting catch-ups.",
        "Retrying a failed Campaign now clears its map Warning.",
        "The first Cardboard Box preview, first Bird attempt text and a building typo now show the correct information."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0105Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Two starting Camp obstacles can reveal Cardboard Planks after clearing."
      ])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "Early Sawmill and Catchen repairs, early recruitment, and their production cycles now complete sooner.",
        "Pawsonry Pebble gathering now takes longer, while Pebble Brick processing is shorter."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Camp Manual Focus badges stay readable within the visible map area.",
        "The Bird production speed bonus now displays its correct name."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Cat portraits now fit circular frames in the Camp and other game panels without clipping or overflow."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0104Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Generic recruits now cycle through every available portrait before any portrait repeats.",
        "Cat experience help now shows the Manager Speed bonus only when it applies to that Cat."
      ])
    }),
    Object.freeze({ label: "Bug Fixes", changes: Object.freeze([]) }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0103Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({ label: "Quality of Life", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Camp Manual Focus status pills now stay compact and anchored inside the visible Camp area.",
        "Notifications now remain readable within the viewport, clear of mobile navigation and nonmodal controls, while staying behind open dialogs.",
        "The opening feeding tutorial now permits only its intended Mochi action, and Exploration Power stays hidden until Exploration is available.",
        "Cannelle's Shop blueprints now reliably unlock their matching Studio-authored Camp decorations."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0100Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Naya's Inn now improves its rarity chances, contracts and Traveler bonuses as Naya reaches new level milestones."
      ])
    }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Camp action pictograms now stay consistently centered across building, radio and demolition controls.",
        "Flower Bush Junk now uses a subtle directional foliage animation in the Camp."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Repeated Studio promotions now preserve newer Exploration drafts instead of overwriting them."
      ])
    }),
    Object.freeze({
      label: "Other",
      changes: Object.freeze([
        "Work recipes, Cannelle's Shop merchandise and Camp category settings now use their canonical Studio-authored data.",
        "Legacy raster animation bases can now be brought into the governed Studio animation workflow."
      ])
    })
  ]);

  const release0099Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Cats can now bring back Small Prey from neighborhood hunting and eat it as a Tier 3 food worth 30 XP."
      ])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "Neighborhood hunting now takes 100 minutes at difficulty 30 and rewards weighted quantities of Small Prey."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Feeding a Cat now plays a dedicated sound and shows the food traveling to the selected Cat before the XP feedback.",
        "Camp building cards stay within two columns, while action bubbles and paw trails remain clearer across buildings and Junk.",
        "Resource definitions, icons, storage rules and Exploration rewards can now be authored and promoted consistently through the Studio."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Radio playback now uses native browser volume when available, restoring reliable local playback in Firefox.",
        "Weighted Exploration reward quantities now survive loading, saving and Studio-authored resource updates."
      ])
    }),
    Object.freeze({
      label: "Other",
      changes: Object.freeze([
        "Studio animation fine-tuning now preserves exact values and reports generation failures more reliably."
      ])
    })
  ]);

  const release0098Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Naya can now join the Gang and unlock her Inn, whose daily board offers Travelers for Exploration support and resource contracts."
      ])
    }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Exploration now uses consistent Warning breadcrumbs for new zones, pending results and world-driven Scouting changes.",
        "Idle Cats now visibly sleep around the Camp, with dedicated sleeping portraits and cozy bubble feedback.",
        "Claiming a completed Camp build, repair or upgrade now shows its positive gains directly on the map.",
        "Camp navigation and placement remain smoother by reusing derived layout data and avoiding redundant previews and media work."
      ])
    }),
    Object.freeze({ label: "Bug Fixes", changes: Object.freeze([]) }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0097Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Scoutings can now follow story-defined availability windows, while an active run always finishes safely before the scouting closes."
      ])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "Cat XP requirements now follow one consistent progression curve across the game."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Camp ambient and building animations now continue smoothly while navigating the Camp."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Audio now resumes reliably after iOS interruptions, and Old Radio volume follows the intended mix.",
        "Mobile Work navigation stays visually stable and readable on iOS.",
        "Camp panels remain above fixed controls on small screens."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0096Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Randomly recruited Cats now draw from an expandable collection of authored Cat Faces while existing recruits keep their portrait.",
        "The Garden Tree now uses its finished directional artwork, animated foliage and matching ambient sound."
      ])
    }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "The game now gives quicker audio feedback for interface actions, dialogue, work, construction and rewards.",
        "Camp Profile now explains the actions that award Camp XP.",
        "Old Radio controls and music credits remain hidden until the Radio has been earned."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Bird visits now follow a saved recurring schedule and appear only when the Garden Tree is present.",
        "Mobile Work navigation and Camp contextual controls now remain stable and reachable on iOS.",
        "Camp fog and soft artwork edges now stay intact while panning near neighboring gardens."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0095Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "The Old Radio can now be earned through Cannelle's story and plays its own shuffled music collection with live playback controls.",
        "Sturdy House Plans now unlock the Stone Storage Shed, including its construction, upgrades and Camp storage benefits.",
        "Cannelle can now trade materials for another material of the same tier.",
        "Purrsuasion recruitment now draws from 36 distinct scenarios."
      ])
    }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Inventory categories and subcategories now reveal progressively as their contents become relevant.",
        "Jobs and actions now use illustrated icons instead of emoji, with clearer Cat-specific job assignments.",
        "Exploration fog is softer and zone markers remain centered on the map.",
        "Camp water and smoke effects now use deterministic directional animations."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Capped AFK catch-up now advances its timestamp correctly instead of replaying elapsed time.",
        "Purrsuasion now ends as soon as its success or failure threshold is reached.",
        "The Builder description now reports its base production bonus correctly."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0094Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Desktop Book learning now keeps draggable word scraps inside a deliberate gesture area around the open book.",
        "Mobile Perk details now scroll inside the Jobs workspace so their full content and controls remain reachable."
      ])
    }),
    Object.freeze({ label: "Bug Fixes", changes: Object.freeze([]) }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0093Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "Ordinary Tier 2 Camp upgrades now require the building's declared Appeal target."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Stylish Straight is now the default interface, with smoother icons and more consistent desktop and mobile layouts across Gang, Bag, Work and Cat assignment screens.",
        "Book learning, mobile Perks and Camp zoom controls now make better use of their available workspace.",
        "Story conversations now preserve their first-view chronology across saved games."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Camp fog now stays anchored to the world while the camera pans and zooms.",
        "Directional and animated Camp asset previews now keep their complete artwork visible, including oversized effects and shadows.",
        "Cat portraits and mobile Camp badges now remain correctly aligned in their illustrated frames."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0092Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "The Stylish interface now uses a warmer unified paper shell, with clearer Camp profile and navigation tabs across desktop and mobile.",
        "Mobile Bag and Work screens now make better use of available space, including a compact two-column Work summary."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "The Work summary now identifies full output storage when it pauses a recipe."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0091Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({ label: "Quality of Life", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Luna and Mochi now use their canonical Cat Faces consistently across dialogue and gameplay.",
        "Cat portraits now keep their visible features correctly framed across the Gang, Camp Profile and story conversations."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0090Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Exploration zones now use clearer unified shapes when they span several map cells.",
        "Story conversations now give Mochi and Luna more expressive portrait treatments.",
        "The Camp Profile avatar is larger and easier to read on mobile."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Purrsuasion interactions are now more reliable on iOS, and the obsolete legacy version has been removed.",
        "The intended Cat Inc display font now ships correctly with Playtest updates."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0089Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({ label: "Quality of Life", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Playtest updates now include and verify every local style, script, icon and preload required by the game entrypoint."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0088Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "The Stylish Straight interface theme offers a cleaner, more geometric alternative across the game.",
        "Book learning now uses more of the available screen on mobile devices.",
        "Camp capacity labels now identify their source more clearly.",
        "Mochi's shocked expression has been refreshed with the Cat Face V2 artwork."
      ])
    }),
    Object.freeze({ label: "Bug Fixes", changes: Object.freeze([]) }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0087Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "Base offline production has increased from 10% to 25%.",
        "Visitor arrival pacing is smoother in the early and late game, and Recruiter bonuses now shorten the countdown correctly.",
        "Catch targets now remain available longer across all difficulty levels."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Book learning now uses a tactile paw-and-slingshot interaction with clearer aiming and feedback.",
        "The Stylish mobile interface has cleaner secondary navigation and keeps the active Focus boost visible.",
        "Cat assignment dialogs now show each Cat's profession.",
        "Camp structures can now display subtle directional animations, beginning with the Small Fountain.",
        "Bernardo now appears as the game's browser icon, and Cat Face expressions preserve their illustrated identity more consistently.",
        "The Sawmill now uses refreshed artwork with improved grounding shadows."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Decoration effects now persist correctly after reloading a save.",
        "Camp system fences now block movement and prevent Cats from selecting adjacent Junk through a fence."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0086Categories = Object.freeze([
    Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "The refreshed illustrated interface is now the default experience for new players, with clearer responsive layouts across Work, Logs, Stories and Exploration.",
        "Selected Camp actions now show a detailed duration breakdown before Cats are assigned.",
        "Cannelle's Shop now displays the currencies available for its offers.",
        "Mobile players now receive a clear warning when browser storage may not preserve their save."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Paused Work recipes now keep their full names visible and their status aligned.",
        "Interface framing now stays stable during structural updates and when switching between Logs sections."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0085Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "The Exploration map now includes a selected-zone inspector with clearer route and reward details.",
        "Failed Exploration attempts now build a persistent Power bonus for the next retry."
      ])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "Builder base speed now scales with Cat level."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Gang profiles now present Cat identity, roles, levels and XP progress in a clearer illustrated layout.",
        "The Stylish Bag now uses illustrated bookmarks and more compact item and knowledge catalogues.",
        "The Work screen now has clearer illustrated slots, stage focus, Boost controls and mobile-friendly filters.",
        "Camp building upgrades now show their target production and capacity totals.",
        "The game now reaches its first usable screen sooner and defers hidden replay and secondary interface images."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Exploration fog now covers hidden plots cleanly without residual lobes.",
        "Purrsuasion now keeps awarded points visible, centers its targets more reliably and clarifies roulette rewards.",
        "Cannelle's Bargain now aligns its victory feedback and reward.",
        "Camp runtime visuals and preview data now remain consistent across optimized asset projections."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0084Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Cannelle's Shop now offers temporary Camp Boost consumables.",
        "Recruiting now uses the new Purrsuasion dial mini-game."
      ])
    }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Camp Level is revealed alongside Appeal, and upgrade-ready buildings show a clear badge that scales with the Camp view.",
        "Cannelle's Shop help is now more compact, and Settings displays the current game version."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Camp Force now counts only Cats that are eligible for the selected action.",
        "Camp houses keep their grounding shadows visible without clipping at the sides.",
        "Neighbor fog now keeps hidden plots covered while moving more smoothly and naturally."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0078Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "The visitor-arrival countdown now opens a live breakdown of raw time, Recruit Speed modifiers and adjusted time.",
        "A persistent Basic/Stylish interface choice now pilots a warmer illustrated-paper look on the Gang screen."
      ])
    }),
    Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "Camp Profile now includes a direct link to the Cat Inc Discord server.",
        "The completed Market Stall now opens Cannelle's Shop directly.",
        "Camp build confirmations now preview the selected construction asset and rotation."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Visitor countdowns now remain readable above neighbor fences at high Camp zoom.",
        "Learned Camp decorations now use the normal construction placement flow.",
        "Bernardo's current canonical Cat Face now appears consistently across the Camp Profile, Gang and dialogue surfaces.",
        "Approaching visitor portraits now scale consistently with other Camp Cat portraits.",
        "The Bird CATCH action is now reliable on iOS when a touch moves slightly before release.",
        "Work Manual Focus now refreshes visible production rates and cycle times immediately."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  const release0108Categories = Object.freeze([
    Object.freeze({
      label: "New Features",
      changes: Object.freeze([
        "Fighters: becoming a Fighter is now permanent. A Fighter only fights, has a single combat level, and all their XP becomes Whisker of Wisdom to give to your other Cats.",
        "After a lost fight, a Fighter recovers in their House (faster in a better House); after a win, they only recover the health they lost.",
        "A new repeatable Scouting, Hunt in the berry grove, brings Small prey from the Woodland Entrance."
      ])
    }),
    Object.freeze({
      label: "Balancing",
      changes: Object.freeze([
        "Neighbourhood mission difficulties were recalibrated for the new XP and success curves.",
        "Exploration missions now usually need several tries unless your Explorator is well trained; missions with big rewards are deliberately harder.",
        "The first trash, neighbour trash and basement Scoutings take longer, so Work stays worthwhile; Naya Inn helpers were rebalanced.",
        "Woodland Entrance missions were recalibrated for the forest stage.",
        "The Job Center Tier 2 upgrade now costs 1 Rock Brick instead of 10.",
        "Buildings no longer grow when they move up a Tier: the Job Center and the Catchen keep their Tier 1 size, with new Tier 2 artwork."
      ])
    }),
    Object.freeze({
      label: "Quality of Life",
      changes: Object.freeze([
        "The World Map and Activities views stay hidden until you unlock them with the Compass.",
        "A Camp building that no longer fits its place is never removed: it keeps everything and you are asked to move it."
      ])
    }),
    Object.freeze({
      label: "Bug Fixes",
      changes: Object.freeze([
        "Reloading no longer hides the manager slots once the Job Center is built.",
        "Cats now get a House even if you do not open the Camp.",
        "A Bird waiting on the Camp is still there after a reload.",
        "A campaign always gives its item reward."
      ])
    }),
    Object.freeze({ label: "Other", changes: Object.freeze([]) })
  ]);

  // Local changes made after the latest published release live here.
  // On publication, promote this entry to `releases`, assign its version/date,
  // then replace these categories with a fresh empty pending release.
  const pendingRelease = Object.freeze({
    baseVersion: "0.0108",
    categories: Object.freeze([
      Object.freeze({ label: "New Features", changes: Object.freeze([]) }),
      Object.freeze({ label: "Balancing", changes: Object.freeze([]) }),
      Object.freeze({ label: "Quality of Life", changes: Object.freeze([]) }),
      Object.freeze({ label: "Bug Fixes", changes: Object.freeze([]) }),
      Object.freeze({ label: "Other", changes: Object.freeze([]) })
    ])
  });

  // Keep the newest release first. The game uses the first entry for the
  // one-time launch panel and renders the complete array in Settings.
  const releases = [
    Object.freeze({
      version: "0.0108",
      date: "2026-12-03",
      categories: release0108Categories
    }),
    Object.freeze({
      version: "0.0107",
      date: "2026-11-19",
      categories: release0107Categories
    }),
    Object.freeze({
      version: "0.0106",
      date: "2026-11-18",
      categories: release0106Categories
    }),
    Object.freeze({
      version: "0.0105",
      date: "2026-09-25",
      categories: release0105Categories
    }),
    Object.freeze({
      version: "0.0104",
      date: "2026-09-20",
      categories: release0104Categories
    }),
    Object.freeze({
      version: "0.0103",
      date: "2026-09-20",
      categories: release0103Categories
    }),
    Object.freeze({
      version: "0.0102",
      date: "2026-09-20",
      categories: release0102Categories
    }),
    Object.freeze({
      version: "0.0101",
      date: "2026-09-20",
      categories: release0101Categories
    }),
    Object.freeze({
      version: "0.0100",
      date: "2026-09-17",
      categories: release0100Categories
    }),
    Object.freeze({
      version: "0.0099",
      date: "2026-09-15",
      categories: release0099Categories
    }),
    Object.freeze({
      version: "0.0098",
      date: "2026-09-15",
      categories: release0098Categories
    }),
    Object.freeze({
      version: "0.0097",
      date: "2026-09-13",
      categories: release0097Categories
    }),
    Object.freeze({
      version: "0.0096",
      date: "2026-09-13",
      categories: release0096Categories
    }),
    Object.freeze({
      version: "0.0095",
      date: "2026-09-12",
      categories: release0095Categories
    }),
    Object.freeze({
      version: "0.0094",
      date: "2026-09-11",
      categories: release0094Categories
    }),
    Object.freeze({
      version: "0.0093",
      date: "2026-09-11",
      categories: release0093Categories
    }),
    Object.freeze({
      version: "0.0092",
      date: "2026-09-09",
      categories: release0092Categories
    }),
    Object.freeze({
      version: "0.0091",
      date: "2026-09-09",
      categories: release0091Categories
    }),
    Object.freeze({
      version: "0.0090",
      date: "2026-09-08",
      categories: release0090Categories
    }),
    Object.freeze({
      version: "0.0089",
      date: "2026-09-07",
      categories: release0089Categories
    }),
    Object.freeze({
      version: "0.0088",
      date: "2026-09-07",
      categories: release0088Categories
    }),
    Object.freeze({
      version: "0.0087",
      date: "2026-09-06",
      categories: release0087Categories
    }),
    Object.freeze({
      version: "0.0086",
      date: "2026-09-05",
      categories: release0086Categories
    }),
    Object.freeze({
      version: "0.0085",
      date: "2026-09-04",
      categories: release0085Categories
    }),
    Object.freeze({
      version: "0.0084",
      date: "2026-09-02",
      categories: release0084Categories
    }),
    Object.freeze({
      version: "0.0083",
      date: "2026-09-01",
      categories: release0083Categories
    }),
    Object.freeze({
      version: "0.0082",
      date: "2026-09-01",
      categories: release0082Categories
    }),
    Object.freeze({
      version: "0.0081",
      date: "2026-09-01",
      categories: release0081Categories
    }),
    Object.freeze({
      version: "0.0080",
      date: "2026-09-01",
      categories: release0080Categories
    }),
    Object.freeze({
      version: "0.0079",
      date: "2026-08-31",
      categories: release0079Categories
    }),
    Object.freeze({
      version: "0.0078",
      date: "2026-08-29",
      categories: release0078Categories
    }),
    Object.freeze({
      version: "0.0077",
      date: "2026-08-28",
      categories: release0077Categories
    }),
    Object.freeze({
      version: "0.0076",
      date: "2026-08-28",
      categories: release0076Categories
    }),
    Object.freeze({
      version: "0.0075",
      date: "2026-08-26",
      categories: release0075Categories
    }),
    Object.freeze({
      version: "0.0074",
      date: "2026-08-25",
      categories: release0074Categories
    }),
    Object.freeze({
      version: "0.0073",
      date: "2026-08-22",
      categories: release0073Categories
    }),
    Object.freeze({
      version: "0.0072",
      date: "2026-08-21",
      categories: release0072Categories
    }),
    Object.freeze({
      version: "0.0071",
      date: "2026-08-21",
      categories: release0071Categories
    }),
    Object.freeze({
      version: "0.0070",
      date: "2026-08-21",
      categories: release0070Categories
    }),
    Object.freeze({
      version: "0.0069",
      date: "2026-08-21",
      categories: release0069Categories
    }),
    Object.freeze({
      version: "0.0068",
      date: "2026-08-20",
      categories: release0068Categories
    }),
    Object.freeze({
      version: "0.0067",
      date: "2026-08-20",
      categories: release0067Categories
    }),
    Object.freeze({
      version: "0.0066",
      date: "2026-08-18",
      categories: release0066Categories
    }),
    Object.freeze({
      version: "0.0065",
      date: "2026-08-17",
      categories: release0065Categories
    }),
    Object.freeze({
      version: "0.0064",
      date: "2026-08-16",
      categories: release0064Categories
    }),
    Object.freeze({
      version: "0.0063",
      date: "2026-08-16",
      categories: release0063Categories
    }),
    Object.freeze({
      version: "0.0062",
      date: "2026-08-14",
      categories: release0062Categories
    }),
    Object.freeze({
      version: "0.0061",
      date: "2026-08-12",
      categories: release0061Categories
    }),
    Object.freeze({
      version: "0.0060",
      date: "2026-08-12",
      categories: release0060Categories
    }),
    Object.freeze({
      version: "0.0059",
      date: "2026-08-11",
      categories: release0059Categories
    }),
    Object.freeze({
      version: "0.0058",
      date: "2026-08-11",
      categories: release0058Categories
    }),
    Object.freeze({
      version: "0.0057",
      date: "2026-08-11",
      categories: release0057Categories
    }),
    Object.freeze({
      version: "0.0056",
      date: "2026-08-11",
      categories: release0056Categories
    }),
    Object.freeze({
      version: "0.0055",
      date: "2026-08-11",
      categories: release0055Categories
    }),
    Object.freeze({
      version: "0.0053",
      date: "2026-08-11",
      categories: release0053Categories
    }),
    Object.freeze({
      version: "0.0052",
      date: "2026-08-11",
      categories: release0052Categories
    }),
    Object.freeze({
      version: "0.0051",
      date: "2026-08-11",
      categories: release0051Categories
    }),
    Object.freeze({
      version: "0.0050",
      date: "2026-08-11",
      categories: release0050Categories
    }),
    Object.freeze({
      version: "0.0049",
      date: "2026-08-11",
      categories: release0049Categories
    }),
    Object.freeze({
      version: "0.0048",
      date: "2026-08-11",
      categories: release0048Categories
    }),
    Object.freeze({
      version: "0.0047",
      date: "2026-08-11",
      categories: release0047Categories
    }),
    Object.freeze({
      version: "0.0046",
      date: "2026-08-11",
      categories: release0046Categories
    }),
    Object.freeze({
      version: "0.0045",
      date: "2026-08-10",
      categories: release0045Categories
    }),
    Object.freeze({
      version: "0.0044",
      date: "2026-08-10",
      categories: release0044Categories
    }),
    Object.freeze({
      version: "0.0043",
      date: "2026-08-10",
      categories: release0043Categories
    }),
    Object.freeze({
      version: "0.0042",
      date: "2026-08-09",
      categories: release0042Categories
    }),
    Object.freeze({
      version: "0.0041",
      date: "2026-08-09",
      categories: release0041Categories
    }),
    Object.freeze({
      version: "0.0040",
      date: "2026-08-07",
      categories: release0040Categories
    }),
    Object.freeze({
      version: "0.0039",
      date: "2026-08-05",
      categories: release0039Categories
    }),
    Object.freeze({
      version: "0.0038",
      date: "2026-07-28",
      categories: release0038Categories
    }),
    Object.freeze({
      version: "0.0037",
      date: "2026-07-28",
      categories: release0037Categories
    }),
    Object.freeze({
      version: "0.0036",
      date: "2026-07-27",
      categories: release0036Categories
    }),
    Object.freeze({
      version: "0.0035",
      date: "2026-07-26",
      categories: release0035Categories
    }),
    Object.freeze({
      version: "0.0034",
      date: "2026-07-26",
      categories: release0034Categories
    }),
    Object.freeze({
      version: "0.0033",
      // ISO format keeps the release history sortable and easy to localize.
      date: "2026-07-25",
      categories: Object.freeze([
        Object.freeze({
          label: "New Features",
          changes: Object.freeze([
            "In-game release notes now appear once after each update, and the complete version history is available from Settings.",
            "Manual Focus unlocks at 4 Cats. Clicks store 0.8 seconds of ×2 production speed, up to 30 seconds, and the reserve follows both phases of the selected recipe.",
            "Camp Engineers now support multiple ranks. Rank 1 extends the AFK cap, while Rank 2 improves the AFK ratio.",
            "New garden and parking campaigns provide Human Leftovers, Rock Bricks and Basic Wood Planks.",
            "A new A1 upper-floor campaign rewards Sturdy House Plans and unlocks the Solid Stone Cathouse.",
            "Bernardo's Gang Leader sphere now includes Daily Quest upgrades, global recruitment speed, Manual Focus improvements and Exploration perks.",
            "The Wood Builder sphere now includes Perfect Auto Builds, scalable cost reductions and specialized Cardboard Box and Wood Cathouse bonuses.",
            "The Explorator sphere now includes Canned Cat Food stock preservation, conditional Triple rewards and separate Doubled and Tripled scouting counters.",
            "Gathering and Processing managers now have two-level production, speed and cost branches, plus additional recipe-slot perks."
          ])
        }),
        Object.freeze({
          label: "Balancing",
          changes: Object.freeze([
            "The recruitment timer now uses ×3 growth through the first 10 steps, ×2 through step 15, then ×1.5 afterward.",
            "Pebbles now unlock at 6 Cats and Explorations at 8 Cats.",
            "Exploration missions now require an Explorator in their first slot. Bernardo can replace one after learning EXPLORATOR.",
            "All Cats now have a maximum level of 100.",
            "Camp Engineer Rank 2 adds 0.5 percentage point to the AFK ratio per Cat level.",
            "Engineer training durations now follow the 2h, 4h, 8h, 12h, 16h, 20h and 24h progression.",
            "Gathering and Processing manager perks now grant 25% per level. Their NEW SLOT perks cost 3 Canned Cat Food.",
            "The first Basic Stone Cathouse now costs 5 Basic Wood Planks and 5 Pebble Bricks.",
            "Bird pity now reduces cursor speed by 5% per failure, up to 35%. Bernardo no longer modifies Bird difficulty."
          ])
        }),
        Object.freeze({
          label: "Quality of Life",
          changes: Object.freeze([
            "Cat levels remain hidden in Gang until Catnip Salad is unlocked.",
            "Work recipes now display their complete Gathering and Processing cycle time and preserve visible Processing progress when a Cat is removed.",
            "Building costs and resource displays now use clearer Tier badges.",
            "Auto-feed selects a more efficient food combination and warns before unavoidable overfeeding.",
            "Bernardo is now visibly assigned while studying a book and cannot perform another action simultaneously.",
            "Job Center and Laboratory training now require explicit validation, show completion notifications and use the trainee's portrait in their progress bars.",
            "A one-time explanation now teaches how manager slots work after the first manager is trained.",
            "Fast simulation no longer makes interactive controls difficult to click or hold.",
            "Sphere connectors remain behind perk nodes, and learning a perk no longer visually resets the central job perk.",
            "Exploration reveals and claimed Exploration rewards now have dedicated sound effects.",
            "Completing the Tutorial now displays a short acknowledgement message."
          ])
        }),
        Object.freeze({
          label: "Other",
          changes: Object.freeze([
            "The D1 house description now correctly states that a human is still home before the evacuation event.",
            "Undiscovered zone names remain hidden in notifications and Gang activity labels.",
            "Exploration fog and Training Center backgrounds now use seamless layered cloud animations.",
            "Rock Bricks obtained before unlocking their recipe now display correctly and remain visible in Inventory.",
            "Two additional Cat portraits have been added to random recruitments.",
            "Grilled Anchovy now correctly states that it grants 10 XP."
          ])
        })
      ])
    })
  ];

  CatInc.data.changelog = Object.freeze({
    currentVersion: releases[0].version,
    releases: Object.freeze(releases),
    pendingRelease: pendingRelease
  });
})(typeof window !== "undefined" ? window : globalThis);
