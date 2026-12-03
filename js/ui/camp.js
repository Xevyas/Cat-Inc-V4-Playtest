(function(root) {
  "use strict";

  const CatInc = root.CatInc = root.CatInc || {};
  const campConnectivity = CatInc.campConnectivity;
  if (!campConnectivity) {
    throw new Error("CatInc.campConnectivity must be loaded before CatInc.camp.");
  }
  const CAMP_TEMPLATE_MANIFEST = CatInc.data && CatInc.data.campTemplates;
  const ACTIVE_CAMP_TEMPLATE = CAMP_TEMPLATE_MANIFEST
    && CAMP_TEMPLATE_MANIFEST.templates
    && CAMP_TEMPLATE_MANIFEST.templates[CAMP_TEMPLATE_MANIFEST.activeTemplateId];
  if (!ACTIVE_CAMP_TEMPLATE) {
    throw new Error("CatInc.data.campTemplates must contain an active template before CatInc.camp.");
  }
  const GRID_WIDTH = ACTIVE_CAMP_TEMPLATE.grid.width;
  const GRID_HEIGHT = ACTIVE_CAMP_TEMPLATE.grid.height;
  const HOUSE_DECOR_HEIGHT = ACTIVE_CAMP_TEMPLATE.grid.houseDecorHeight;
  const TERRAIN_DETAIL_FRAME_SIZE = 1.4;
  const TERRAIN_DETAIL_FRAME_INSET = 0.2;
  const DEFAULT_TERRAIN_TYPE_ID = ACTIVE_CAMP_TEMPLATE.defaultTerrainTypeId;
  const TERRAIN_TYPES = Object.freeze((ACTIVE_CAMP_TEMPLATE.terrainTypes || []).reduce(function(index, type) {
    if (type && typeof type.id === "string" && type.baseTile
        && Array.isArray(type.detailOverlays) && type.detailOverlays.length > 0) {
      index[type.id] = type;
    }
    return index;
  }, {}));
  if (!TERRAIN_TYPES[DEFAULT_TERRAIN_TYPE_ID]) {
    throw new Error("The active Camp template must declare its default terrain type.");
  }
  const RUNTIME_MANIFEST = CatInc.data && CatInc.data.campAssets
    ? CatInc.data.campAssets
    : { assets: {} };
  const STICKER_CATALOG = RUNTIME_MANIFEST.stickers || { schemaVersion: 1, colors: [], items: [] };
  const STICKER_ITEMS = Object.freeze((STICKER_CATALOG.items || []).reduce(function(index, item) {
    if (item && typeof item.id === "string") index[item.id] = Object.freeze({...item});
    return index;
  }, {}));
  const STICKER_COLORS = Object.freeze((STICKER_CATALOG.colors || []).reduce(function(index, color) {
    if (color && typeof color.id === "string") index[color.id] = Object.freeze({...color});
    return index;
  }, {}));
  const GAMEPLAY_MANIFEST = CatInc.data && CatInc.data.campGameplay
    ? CatInc.data.campGameplay
    : { definitions: {} };
  const runtimeSearch = root.location && typeof root.location.search === "string"
    ? root.location.search
    : "";
  const runtimeDebug = /(?:^|[?&])debug=1(?:&|$)/.test(runtimeSearch);
  const runtimeFootprintFixture = runtimeDebug
    && /(?:^|[?&])footprintFixture=1(?:&|$)/.test(runtimeSearch);

  function runtimeQueryValue(name) {
    const match = runtimeSearch.match(new RegExp("(?:^|[?&])" + name + "=([^&]*)"));
    if (!match) return "";
    try {
      return decodeURIComponent(match[1].replace(/\+/g, " "));
    } catch (error) {
      return "";
    }
  }

  const runtimeTestSelection = runtimeDebug ? {
    assetId: runtimeQueryValue("campAssetTest"),
    tier: Number(runtimeQueryValue("campAssetTier")),
    revision: Number(runtimeQueryValue("campAssetRevision"))
  } : null;

  function runtimeAssetFamily(typeId) {
    return (RUNTIME_MANIFEST.assets && RUNTIME_MANIFEST.assets[typeId])
      || (RUNTIME_MANIFEST.environmentAssets && RUNTIME_MANIFEST.environmentAssets[typeId])
      || (RUNTIME_MANIFEST.edgeAssets && RUNTIME_MANIFEST.edgeAssets[typeId])
      || null;
  }

  function runtimeRevision(typeId, preferredTier, allowedFallbackTier) {
    const family = runtimeAssetFamily(typeId);
    if (!family || !family.tiers) return null;
    let tierNumber = Number.isInteger(preferredTier) && preferredTier > 0
      ? preferredTier
      : 1;
    let revisionNumber = null;
    if (
      runtimeTestSelection
      && runtimeTestSelection.assetId === family.assetId
      && Number.isFinite(runtimeTestSelection.tier)
      && Number.isFinite(runtimeTestSelection.revision)
    ) {
      tierNumber = runtimeTestSelection.tier;
      revisionNumber = runtimeTestSelection.revision;
    }
    const reviewRevisionRequested = revisionNumber != null;
    let tier = family.tiers[String(tierNumber)];
    const exactLiveRevision = tier && Number.isInteger(tier.liveRevision)
      && tier.revisions && tier.revisions[String(tier.liveRevision)];
    if ((!exactLiveRevision || exactLiveRevision.status !== "live") && !reviewRevisionRequested) {
      const fallbackTiers = Object.keys(family.tiers).map(Number).filter(function(candidate) {
        const candidateTier = family.tiers[String(candidate)];
        const candidateRevision = candidateTier && Number.isInteger(candidateTier.liveRevision)
          && candidateTier.revisions && candidateTier.revisions[String(candidateTier.liveRevision)];
        return Number.isInteger(candidate)
          && candidate <= tierNumber
          && (!Number.isInteger(allowedFallbackTier) || candidate === allowedFallbackTier)
          && candidateTier
          && candidateRevision && candidateRevision.status === "live";
      }).sort(function(a, b) { return b - a; });
      tierNumber = fallbackTiers.length > 0 ? fallbackTiers[0] : 1;
      tier = family.tiers[String(tierNumber)];
    }
    if (!tier) return null;
    if (revisionNumber == null) revisionNumber = tier.liveRevision;
    if (revisionNumber == null) return null;
    const revision = tier.revisions[String(revisionNumber)] || null;
    return revision && (reviewRevisionRequested || revision.status === "live")
      ? revision
      : null;
  }

  function runtimeSpritePath(path, revision) {
    if (!path) return "";
    const separator = String(path).includes("?") ? "&" : "?";
    return String(path) + separator + "camp-runtime=" + revision.tier + "." + revision.revision;
  }

  function normaliserStickerSlot(value) {
    if (!value || typeof value !== "object") return null;
    if (value.enabled === false) return null;
    const mode = value.mode === "surface" || value.mode === "pitched-roof"
      ? value.mode
      : "none";
    if (mode === "none" || typeof value.id !== "string") return null;
    const allowed = mode === "surface" ? ["surface"] : ["left", "right"];
    if (!["storage", "general", "jobs"].includes(value.category)) return null;
    if (!value.anchors || typeof value.anchors !== "object") return null;
    const anchors = {};
    for (const direction of ["down", "right", "up", "left"]) {
      const mapping = value.anchors[direction];
      if (!mapping || !allowed.includes(mapping.auto)) return null;
      const normalized = {auto: mapping.auto};
      for (const anchorId of allowed) {
        const point = mapping[anchorId];
        if (!point || !Number.isFinite(Number(point.x)) || !Number.isFinite(Number(point.y))) return null;
        normalized[anchorId] = Object.freeze({
          x: Math.max(0, Math.min(1, Number(point.x))),
          y: Math.max(0, Math.min(1, Number(point.y))),
          visible: point.visible !== false,
          quad: Array.isArray(point.quad) && point.quad.length === 4
            && point.quad.every(function(corner) {
              return corner && Number.isFinite(Number(corner.x)) && Number.isFinite(Number(corner.y));
            })
            ? Object.freeze(point.quad.map(function(corner) {
                return Object.freeze({x: Number(corner.x), y: Number(corner.y)});
              }))
            : null
        });
      }
      anchors[direction] = Object.freeze(normalized);
    }
    return Object.freeze({
      id: value.id,
      mode: mode,
      category: value.category,
      anchors: Object.freeze(anchors),
      anchorReview: value.anchorReview === true,
      required: value.required === true || value.category === "storage",
      baseSticker: value.baseSticker === true || value.category === "storage",
      defaultStickerId: typeof value.defaultStickerId === "string" ? value.defaultStickerId : null,
      defaultColorId: typeof value.defaultColorId === "string" ? value.defaultColorId : null,
      defaultScale: Number.isFinite(Number(value.defaultScale))
        ? Math.max(0.8, Math.min(2, Number(value.defaultScale)))
        : 1,
      defaultAnchorChoice: value.defaultAnchorChoice === "left" || value.defaultAnchorChoice === "right"
        ? value.defaultAnchorChoice
        : "auto"
    });
  }

  function stickerSlotForType(typeOrId) {
    const type = typeof typeOrId === "string" ? ITEM_TYPES[typeOrId] : typeOrId;
    return type && type.stickerSlot ? normaliserStickerSlot(type.stickerSlot) : null;
  }

  function normaliserStickerSelection(value, typeOrId) {
    const slot = stickerSlotForType(typeOrId);
    if (!slot) return null;
    const source = value && typeof value === "object" && !Array.isArray(value) ? value : {};
    let sticker = STICKER_ITEMS[source.stickerId];
    const explicitSelection = Boolean(
      sticker && sticker.category === slot.category && source.slotId === slot.id
    );
    if (!explicitSelection) {
      if (!slot.baseSticker) return null;
      sticker = slot.defaultStickerId && STICKER_ITEMS[slot.defaultStickerId];
    }
    if (!sticker || sticker.category !== slot.category) return null;
    const colorId = sticker.colorIds.includes(source.colorId)
      ? source.colorId
      : (slot.defaultColorId && sticker.colorIds.includes(slot.defaultColorId)
        ? slot.defaultColorId
        : sticker.defaultColorId);
    const rawScale = Number(source.scale);
    const scale = Number.isFinite(rawScale)
      ? Math.max(0.8, Math.min(2, rawScale))
      : slot.defaultScale;
    const anchorChoice = slot.mode === "pitched-roof"
      && (source.anchorChoice === "left" || source.anchorChoice === "right")
      ? source.anchorChoice
      : slot.defaultAnchorChoice;
    return Object.freeze({
      stickerId: sticker.id,
      colorId: colorId,
      scale: Math.round(scale * 1000) / 1000,
      slotId: slot.id,
      anchorChoice: anchorChoice
    });
  }

  function resoudreAncrageSticker(typeOrId, rotation, anchorChoice) {
    const slot = stickerSlotForType(typeOrId);
    if (!slot) return null;
    const direction = ({0: "down", 90: "right", 180: "up", 270: "left"})[normaliserRotation(rotation)] || "down";
    const mapping = slot.anchors[direction];
    const requested = anchorChoice === "auto" ? mapping.auto : anchorChoice;
    const anchorId = mapping[requested] ? requested : mapping.auto;
    const point = mapping[anchorId];
    return Object.freeze({anchorId: anchorId, x: point.x, y: point.y, quad: point.quad, visible: point.visible});
  }

  function stickerVisualForSelection(typeOrId, value, rotation) {
    const selection = normaliserStickerSelection(value, typeOrId);
    if (!selection) return null;
    const sticker = STICKER_ITEMS[selection.stickerId];
    const color = STICKER_COLORS[selection.colorId];
    const anchor = resoudreAncrageSticker(typeOrId, rotation, selection.anchorChoice);
    if (!sticker || !color || !anchor || anchor.visible === false) return null;
    return Object.freeze({
      ...selection,
      image: sticker.runtimePath
        + (sticker.runtimePath.includes("?") ? "&" : "?") + "sticker-art=3",
      color: color.hex,
      x: anchor.x,
      y: anchor.y,
      quad: anchor.quad || null,
      rotation: normaliserRotation(rotation)
    });
  }

  function stickerChoicesForType(typeOrId) {
    const slot = stickerSlotForType(typeOrId);
    if (!slot) return Object.freeze([]);
    return Object.freeze(Object.values(STICKER_ITEMS).filter(function(item) {
      return item.category === slot.category;
    }));
  }

  function stickerFocusControlKey(value) {
    return ["id", "color", "scale", "anchor"].includes(value) ? value : "scale";
  }

  function runtimeAccess(runtimeAccessValue, fallbackAccess) {
    if (!runtimeAccessValue) return fallbackAccess;
    if (!fallbackAccess || !Array.isArray(runtimeAccessValue.ports)) return runtimeAccessValue;
    const fallbackPorts = new Map((fallbackAccess.ports || []).map(function(port) {
      return [port.id, port];
    }));
    return Object.freeze({
      ...fallbackAccess,
      ...runtimeAccessValue,
      ports: Object.freeze(runtimeAccessValue.ports.map(function(port, index) {
        const fallbackPort = fallbackPorts.get(port.id) || (fallbackAccess.ports || [])[index];
        return Object.freeze({...fallbackPort, ...port});
      }))
    });
  }

  function runtimeItem(typeId, fallback) {
    const revision = runtimeRevision(typeId, 1);
    if (!revision) return Object.freeze(fallback);
    const family = runtimeAssetFamily(typeId);
    const tierFootprints = {};
    const tierAccess = {};
    Object.keys(family && family.tiers || {}).forEach(function(tierNumber) {
      const tierRevision = runtimeRevision(typeId, Number(tierNumber));
      if (!tierRevision) return;
      tierFootprints[tierNumber] = Object.freeze({
        width: tierRevision.width,
        height: tierRevision.height,
        occupiedCells: Array.isArray(tierRevision.occupiedCells)
          ? Object.freeze(tierRevision.occupiedCells.map(function(cell) { return Object.freeze({...cell}); }))
          : undefined
      });
      const tierFallbackAccess = Number(tierNumber) === 1 ? fallback.access : null;
      tierAccess[tierNumber] = Object.prototype.hasOwnProperty.call(tierRevision, "access")
        ? runtimeAccess(tierRevision.access, tierFallbackAccess)
        : tierFallbackAccess;
    });
    const sprites = {};
    Object.keys(revision.sprites || {}).forEach(function(direction) {
      sprites[direction] = runtimeSpritePath(revision.sprites[direction], revision);
    });
    return Object.freeze({
      ...fallback,
      label: revision.name || fallback.label,
      width: revision.width,
      height: revision.height,
      occupiedCells: revision.occupiedCells,
      tierFootprints: Object.freeze(tierFootprints),
      tierAccess: Object.freeze(tierAccess),
      asset: sprites.down || fallback.asset,
      assets: Object.freeze(sprites),
      access: Object.prototype.hasOwnProperty.call(revision, "access")
        ? runtimeAccess(revision.access, fallback.access)
        : fallback.access,
      minCatLevel: revision.gameplay && Number.isInteger(revision.gameplay.minCatLevel)
        ? revision.gameplay.minCatLevel
        : fallback.minCatLevel,
      durationSeconds: revision.gameplay && Number.isInteger(revision.gameplay.clearDurationSeconds)
        ? revision.gameplay.clearDurationSeconds
        : fallback.durationSeconds,
      requiredCats: revision.gameplay && Number.isInteger(revision.gameplay.requiredCats)
        ? revision.gameplay.requiredCats
        : (fallback.requiredCats || 1),
      gameplay: revision.gameplay || fallback.gameplay,
      stickerSlot: normaliserStickerSlot(revision.stickerSlot || fallback.stickerSlot),
      canonicalOrientation: family && family.category === "junk" ? "down" : "",
      runtimeAssetId: typeId,
      runtimeTier: revision.tier,
      runtimeRevision: revision.revision,
      runtimeStatus: revision.status
    });
  }

  function runtimePathType(typeId, fallback) {
    const family = runtimeAssetFamily(typeId);
    const revision = runtimeRevision(typeId, 1);
    if (!revision || !revision.buildingJoin) return Object.freeze(fallback);
    const constructedAtlas = revision.constructedAtlas && {
      ...revision.constructedAtlas,
      cornerFills: Object.fromEntries(Object.entries(revision.constructedAtlas.cornerFills || {}).map(function(entry) {
        return [entry[0], runtimeSpritePath(entry[1], revision)];
      })),
      roles: Object.fromEntries(Object.entries(revision.constructedAtlas.roles || {}).map(function(entry) {
        return [entry[0], entry[1].map(function(path) { return runtimeSpritePath(path, revision); })];
      })),
      buildingJoin: Object.fromEntries(Object.entries(revision.constructedAtlas.buildingJoin || {}).map(function(entry) {
        return [entry[0], Object.fromEntries(Object.entries(entry[1]).map(function(directionEntry) {
          return [directionEntry[0], runtimeSpritePath(directionEntry[1], revision)];
        }))];
      }))
    };
    return Object.freeze({
      ...fallback,
      runtimeAssetId: family && family.assetId || typeId,
      label: revision.name || fallback.label,
      roadMaterial: typeId,
      pathProfile: revision.pathProfile === "constructed" ? "constructed" : "organic",
      buildingJoin: Object.freeze({
        ...revision.buildingJoin,
        merged: Object.freeze({...revision.buildingJoin.merged})
      }),
      constructedAtlas: constructedAtlas ? Object.freeze(constructedAtlas) : null,
      asset: runtimeSpritePath(
        revision.sprites && revision.sprites.down,
        revision
      ) || fallback.asset
    });
  }

  function gameplayItem(typeId, fallback) {
    const definition = GAMEPLAY_MANIFEST.definitions && GAMEPLAY_MANIFEST.definitions[typeId];
    if (!definition) return fallback;
    return Object.freeze({
      ...fallback,
      label: fallback.label || definition.name
    });
  }

  function gameplayRuntimeItem(typeId, fallback) {
    const definition = GAMEPLAY_MANIFEST.definitions && GAMEPLAY_MANIFEST.definitions[typeId];
    const runtimeId = definition && definition.assetId
      ? Object.keys(RUNTIME_MANIFEST.assets || {}).find(function(candidateId) {
        return RUNTIME_MANIFEST.assets[candidateId].assetId === definition.assetId;
      })
      : null;
    return runtimeItem(runtimeId || typeId, fallback);
  }

  function runtimeVisualForTier(typeId, functionalTier) {
    const definition = GAMEPLAY_MANIFEST.definitions && GAMEPLAY_MANIFEST.definitions[typeId];
    const tierConfig = definition && definition.upgradeTiers
      && definition.upgradeTiers[String(functionalTier)];
    const allowedFallbackTier = tierConfig && Number.isInteger(tierConfig.visualFallbackTier)
      ? tierConfig.visualFallbackTier
      : null;
    const revision = runtimeRevision(typeId, functionalTier, allowedFallbackTier);
    if (!revision || !revision.sprites) return null;
    const sprites = {};
    Object.keys(revision.sprites).forEach(function(direction) {
      sprites[direction] = runtimeSpritePath(revision.sprites[direction], revision);
    });
    const groundingSprites = {};
    Object.keys(revision.groundingSprites || {}).forEach(function(direction) {
      groundingSprites[direction] = runtimeSpritePath(
        revision.groundingSprites[direction], revision
      );
    });
    const animation = revision.animation && revision.animation.mode === "overlay-apng"
      ? {
          mode: revision.animation.mode,
          familyId: revision.animation.familyId || "",
          frameCount: revision.animation.frameCount,
          frameDurationMs: revision.animation.frameDurationMs,
          composition: revision.animation.composition || "overlay",
          registration: revision.animation.registration || null,
          sprites: Object.keys(revision.animation.sprites || {}).reduce(function(paths, direction) {
            paths[direction] = runtimeSpritePath(revision.animation.sprites[direction], revision);
            return paths;
          }, {}),
          dynamicShadowSprites: Object.keys(revision.animation.dynamicShadowSprites || {}).reduce(function(paths, direction) {
            paths[direction] = runtimeSpritePath(revision.animation.dynamicShadowSprites[direction], revision);
            return paths;
          }, {})
        }
      : null;
    return {
      tier: revision.tier,
      revision: revision.revision,
      sprites: sprites,
      groundingSprites: groundingSprites,
      groundingBounds: revision.groundingBounds || null,
      animation: animation,
      width: revision.width,
      height: revision.height,
      occupiedCells: revision.occupiedCells
    };
  }

  function runtimeEnvironmentRevision(typeId, preferredTier) {
    const family = runtimeAssetFamily(typeId);
    if (!family || !family.tiers) return null;
    const tierNumber = Number.isInteger(preferredTier) && preferredTier > 0
      ? preferredTier
      : 1;
    const tier = family.tiers[String(tierNumber)];
    if (!tier || !Number.isInteger(tier.liveRevision)) return null;
    return tier.revisions && tier.revisions[String(tier.liveRevision)] || null;
  }

  function runtimeFenceType(typeId) {
    const revision = runtimeEnvironmentRevision(typeId, 1);
    if (!revision || !revision.sprites) return null;
    const sprites = {};
    Object.keys(revision.sprites).forEach(function(direction) {
      sprites[direction] = runtimeSpritePath(revision.sprites[direction], revision);
    });
    const edgeSprites = {};
    Object.keys(revision.edgeSprites || {}).forEach(function(part) {
      edgeSprites[part] = runtimeSpritePath(revision.edgeSprites[part], revision);
    });
    const edgeForegroundSprites = {};
    Object.keys(revision.edgeForegroundSprites || {}).forEach(function(part) {
      edgeForegroundSprites[part] = runtimeSpritePath(
        revision.edgeForegroundSprites[part],
        revision
      );
    });
    return Object.freeze({
      id: typeId,
      label: revision.name || "Camp Fence",
      width: 1,
      height: 1,
      color: "fence",
      category: "fence",
      continuous: true,
      edgePlacement: true,
      blocksMovement: false,
      motifLength: Object.keys(edgeSprites).length
        ? 2
        : Math.max(1, revision.width || 1, revision.height || 1),
      asset: sprites.right || sprites.down || "",
      assets: Object.freeze(sprites),
      edgeSprites: Object.freeze(edgeSprites),
      edgeForegroundSprites: Object.freeze(edgeForegroundSprites),
      spriteBounds: Object.freeze(revision.spriteBounds || {}),
      runtimeTier: revision.tier,
      runtimeRevision: revision.revision,
      runtimeStatus: revision.status
    });
  }
  const CARDBOARD_BOX_ACCESS = Object.freeze({
    activationPolicy: "all-ports-reachable",
    cellPolicy: "all-cells-reachable",
    ports: Object.freeze([
      Object.freeze({
        id: "main-door",
        side: "south",
        approachCells: Object.freeze([
          Object.freeze({ x: 0, y: 1 })
        ]),
        minimumReachableCells: 1
      })
    ])
  });
  const JOB_CENTER_ACCESS = Object.freeze({
    activationPolicy: "all-ports-reachable",
    cellPolicy: "all-cells-reachable",
    ports: Object.freeze([
      Object.freeze({
        id: "main-door",
        side: "south",
        approachCells: Object.freeze([
          Object.freeze({ x: 0, y: 2 }),
          Object.freeze({ x: 1, y: 2 })
        ]),
        minimumReachableCells: 2
      })
    ])
  });

  function singleEntranceAccess(width, height) {
    return Object.freeze({
      activationPolicy: "all-ports-reachable",
      cellPolicy: "all-cells-reachable",
      ports: Object.freeze([
        Object.freeze({
          id: "main-door",
          side: "south",
          approachCells: Object.freeze([
            Object.freeze({ x: Math.floor(width / 2), y: height })
          ]),
          minimumReachableCells: 1
        })
      ])
    });
  }

  const CATCHEN_ACCESS = Object.freeze({
    activationPolicy: "all-ports-reachable",
    ports: Object.freeze([
      Object.freeze({
        id: "access-1",
        side: "south",
        cellPolicy: "any-cell-reachable",
        approachCells: Object.freeze([
          Object.freeze({ x: 0, y: 1 }),
          Object.freeze({ x: 1, y: 1 })
        ]),
        minimumReachableCells: 1
      })
    ])
  });
  const PAWSONRY_ACCESS = singleEntranceAccess(2, 2);
  const OPERATIONS_TABLE_ACCESS = singleEntranceAccess(2, 1);
  const LABORATORY_ACCESS = singleEntranceAccess(3, 1);
  const STORAGE_ACCESS = singleEntranceAccess(1, 1);
  const STORAGE_STICKER_SLOT = Object.freeze({
    id: "front-surface",
    mode: "surface",
    category: "storage",
    required: true,
    defaultStickerId: "storage-stacked-boxes",
    defaultColorId: "kraft",
    defaultScale: 1,
    defaultAnchorChoice: "auto",
    anchors: Object.freeze({
      down: Object.freeze({auto: "surface", surface: Object.freeze({x: 0.5, y: 0.46})}),
      right: Object.freeze({auto: "surface", surface: Object.freeze({x: 0.55, y: 0.46})}),
      up: Object.freeze({auto: "surface", surface: Object.freeze({x: 0.5, y: 0.46})}),
      left: Object.freeze({auto: "surface", surface: Object.freeze({x: 0.45, y: 0.46})})
    })
  });

  const BASE_ITEM_TYPES = {
    cardboardBox: gameplayItem("cardboardBox", runtimeItem("cardboardBox", {
      id: "cardboardBox",
      label: "Cardboard Box",
      width: 1,
      height: 1,
      color: "cardboard",
      category: "house",
      rotatable: true,
      blocksMovement: true,
      access: CARDBOARD_BOX_ACCESS
    })),
    woodCathouse: gameplayItem("woodCathouse", gameplayRuntimeItem("woodCathouse", {
      id: "woodCathouse",
      label: "Wood Cathouse",
      width: 1,
      height: 1,
      color: "wood",
      category: "house",
      rotatable: true,
      blocksMovement: true,
      access: singleEntranceAccess(1, 1)
    })),
    jobCenter: runtimeItem("jobCenter", {
      id: "jobCenter",
      label: "Job Center",
      width: 2,
      height: 2,
      color: "job-center",
      category: "building",
      rotatable: true,
      blocksMovement: true,
      access: JOB_CENTER_ACCESS
    }),
    sawmill: runtimeItem("sawmill", {
      id: "sawmill",
      label: "Sawmill",
      width: 2,
      height: 1,
      color: "wood",
      category: "building",
      rotatable: true
    }),
    catchen: runtimeItem("catchen", {
      id: "catchen",
      label: "Catchen",
      width: 2,
      height: 1,
      color: "food",
      category: "building",
      rotatable: true,
      blocksMovement: true,
      access: CATCHEN_ACCESS
    }),
    pawsonry: runtimeItem("pawsonry", {
      id: "pawsonry",
      label: "Pawsonry",
      width: 2,
      height: 2,
      color: "stone",
      category: "building",
      rotatable: true,
      blocksMovement: true,
      access: PAWSONRY_ACCESS
    }),
    operationsTable: gameplayItem("operationsTable", gameplayRuntimeItem("operationsTable", {
      id: "operationsTable",
      label: "Operations Table",
      width: 2,
      height: 1,
      color: "operations",
      category: "building",
      rotatable: true,
      blocksMovement: true,
      access: OPERATIONS_TABLE_ACCESS
    })),
    laboratory: runtimeItem("laboratory", Object.freeze({
      id: "laboratory",
      label: "Laboratory",
      width: 3,
      height: 1,
      color: "laboratory",
      category: "building",
      rotatable: false,
      blocksMovement: true,
      access: LABORATORY_ACCESS,
      asset: "img/Buildings/Laboratory_Final.png?v=0.0034"
    })),
    storage: gameplayItem("storage", runtimeItem("storage", Object.freeze({
      id: "storage",
      label: "Small Storage Shed",
      width: 1,
      height: 1,
      color: "storage",
      category: "building",
      rotatable: true,
      blocksMovement: true,
      access: STORAGE_ACCESS,
      stickerSlot: STORAGE_STICKER_SLOT
    }))),
    stoneStorageShed: gameplayItem("stoneStorageShed", gameplayRuntimeItem("stoneStorageShed", {
      id: "stoneStorageShed",
      label: "Stone Storage Shed",
      width: 1,
      height: 1,
      color: "stone",
      category: "building",
      rotatable: true,
      blocksMovement: true,
      access: singleEntranceAccess(1, 1)
    })),
    marketStall: gameplayItem("marketStall", gameplayRuntimeItem("marketStall", {
      id: "marketStall",
      label: "Market Stall",
      width: 2,
      height: 2,
      color: "market",
      category: "building",
      rotatable: true,
      blocksMovement: true,
      access: singleEntranceAccess(2, 2)
    })),
    nayaSInn: gameplayItem("nayaSInn", gameplayRuntimeItem("nayaSInn", {
      id: "nayaSInn",
      label: "Naya's Inn",
      width: 3,
      height: 2,
      color: "market",
      category: "building",
      rotatable: true,
      blocksMovement: true,
      access: singleEntranceAccess(3, 2)
    })),
    smallFountain: gameplayItem("smallFountain", gameplayRuntimeItem("smallFountain", {
      id: "smallFountain",
      label: "Small Fountain",
      width: 1,
      height: 1,
      color: "fountain",
      category: "decoration",
      rotatable: true,
      blocksMovement: true
    })),
    cardboardLitterbox: gameplayItem("cardboardLitterbox", gameplayRuntimeItem("cardboardLitterbox", {
      id: "cardboardLitterbox",
      label: "Cardboard Litterbox",
      width: 1,
      height: 1,
      color: "cardboard",
      category: "decoration",
      rotatable: true,
      blocksMovement: true
    })),
    tree: runtimeItem("tree", {
      id: "tree",
      label: "Tree",
      width: 2,
      height: 2,
      color: "nature",
      category: "decoration"
    }),
    catToy: Object.freeze({
      id: "catToy",
      label: "Cat Toy",
      width: 1,
      height: 1,
      color: "toy",
      category: "decoration"
    }),
    junkGreenBush: runtimeItem("junkGreenBush", {
      id: "junkGreenBush",
      label: "Green Bush",
      width: 2,
      height: 1,
      color: "junk",
      category: "junk",
      minCatLevel: 0,
      durationSeconds: 20 * 60
    }),
    junkThornBush: runtimeItem("junkThornBush", {
      id: "junkThornBush",
      label: "Thorny Bramble Bush",
      width: 2,
      height: 1,
      color: "junk",
      category: "junk",
      minCatLevel: 2,
      durationSeconds: 20 * 60
    }),
    junkFlowerBush: runtimeItem("junkFlowerBush", {
      id: "junkFlowerBush",
      label: "Flowering Bush",
      width: 2,
      height: 1,
      color: "junk",
      category: "junk",
      minCatLevel: 0,
      durationSeconds: 20 * 60
    }),
    junkPebblePile: runtimeItem("junkPebblePile", {
      id: "junkPebblePile",
      label: "Pile of Pebbles",
      width: 1,
      height: 1,
      color: "junk",
      category: "junk",
      minCatLevel: 0,
      durationSeconds: 10 * 60
    }),
    junkStoneBlockPile: runtimeItem("junkStoneBlockPile", {
      id: "junkStoneBlockPile",
      label: "Pile of Stone Blocks",
      width: 2,
      height: 2,
      color: "junk",
      category: "junk",
      minCatLevel: 4,
      durationSeconds: 80 * 60
    }),
    junkTallGrass: runtimeItem("junkTallGrass", {
      id: "junkTallGrass",
      label: "Tall Green Grass",
      width: 1,
      height: 1,
      color: "junk",
      category: "junk",
      minCatLevel: 0,
      durationSeconds: 10 * 60
    }),
    road: runtimePathType("basicTrail", {
      id: "road",
      label: "Basic Trail",
      width: 1,
      height: 1,
      color: "road",
      category: "road",
      continuous: true,
      blocksMovement: false,
      roadMaterial: "basicTrail",
      asset: "img/Maps/Camp%20Runtime/Paths/Basic%20Trail_Camp_TopDown_Watercolor_Game_v1.png?v=0.0001"
    })
  };
  // Every constructible catalogue house, building or decoration with a Live
  // Studio visual is registered from its definition; the hand entries above
  // only carry what the catalogue does not (access fallbacks, colours, stickers).
  const CATALOG_CATEGORY_TO_ITEM_CATEGORY = Object.freeze({
    house: "house",
    building: "building",
    "production-building": "building",
    decoration: "decoration"
  });
  Object.entries(GAMEPLAY_MANIFEST.definitions || {}).forEach(function(entry) {
    const typeId = entry[0], definition = entry[1];
    const category = CATALOG_CATEGORY_TO_ITEM_CATEGORY[definition.category];
    if (BASE_ITEM_TYPES[typeId] || !category
        || !definition.build || definition.build.entryMode !== "build") return;
    const runtimeId = Object.keys(RUNTIME_MANIFEST.assets || {}).find(function(candidateId) {
      return RUNTIME_MANIFEST.assets[candidateId].assetId === definition.assetId;
    });
    if (!runtimeId || !runtimeRevision(runtimeId, 1)) return;
    BASE_ITEM_TYPES[typeId] = gameplayRuntimeItem(typeId, {
      id: typeId, label: definition.name,
      width: definition.footprint.width, height: definition.footprint.height,
      category: category, rotatable: true, blocksMovement: true, access: []
    });
  });
  const LEGACY_TYPE_ALIASES = Object.freeze({
    kitchen: "catchen"
  });
  const INITIAL_BUILDABLE_RECT = Object.freeze({...ACTIVE_CAMP_TEMPLATE.initialBuildableRect});
  const TERRITORY_ZONES = Object.freeze(ACTIVE_CAMP_TEMPLATE.zones.reduce(function(zones, zone) {
    zones[zone.id] = Object.freeze({...zone});
    return zones;
  }, {}));
  const INITIAL_ZONE_ID = ACTIVE_CAMP_TEMPLATE.zones.find(function(zone) { return zone.initial; }).id;

  function devVisualItemTypes(baseTypes) {
    if (!runtimeDebug || !RUNTIME_MANIFEST.assets) return {};
    const visualTypes = {};
    Object.keys(RUNTIME_MANIFEST.assets).forEach(function(runtimeId) {
      if (baseTypes[runtimeId]) return;
      const family = RUNTIME_MANIFEST.assets[runtimeId];
      Object.keys(family.tiers || {}).map(Number).sort(function(a, b) { return a - b; }).forEach(function(tierNumber) {
        const tier = family.tiers[String(tierNumber)];
        if (!tier || !Number.isInteger(tier.liveRevision)) return;
        const revision = tier.revisions && tier.revisions[String(tier.liveRevision)];
        if (!revision || revision.status !== "live") return;
        const sprites = {};
        Object.keys(revision.sprites || {}).forEach(function(direction) {
          sprites[direction] = runtimeSpritePath(revision.sprites[direction], revision);
        });
        const typeId = "devVisual" + runtimeId.charAt(0).toUpperCase() + runtimeId.slice(1) + "Tier" + tierNumber;
        visualTypes[typeId] = Object.freeze({
          id: typeId,
          label: (revision.name || family.name || runtimeId) + " · T" + tierNumber,
          width: revision.width,
          height: revision.height,
          occupiedCells: revision.occupiedCells,
          tierFootprints: Object.freeze({
            [String(tierNumber)]: Object.freeze({
              width: revision.width, height: revision.height,
              occupiedCells: revision.occupiedCells
            })
          }),
          color: "dev-visual",
          category: "dev-library",
          rotatable: family.category !== "junk" && Object.keys(sprites).length > 1,
          canonicalOrientation: family.category === "junk" ? "down" : "",
          blocksMovement: true,
          visualOnly: true,
          asset: sprites.down || "",
          assets: Object.freeze(sprites),
          access: revision.access,
          runtimeId: runtimeId,
          runtimeTier: tierNumber,
          runtimeRevision: revision.revision,
          runtimeStatus: revision.status
        });
      });
    });
    if (runtimeFootprintFixture && baseTypes.cardboardBox) {
      const fixture = baseTypes.cardboardBox;
      visualTypes.cardboardBox = Object.freeze({
        ...fixture,
        occupiedCells: undefined,
        tierAccess: Object.freeze({
          ...(fixture.tierAccess || {}),
          2: Object.freeze({
            activationPolicy: "all-ports-reachable",
            ports: Object.freeze([Object.freeze({
              id: "fixture-notch",
              side: "west",
              cellPolicy: "all-cells-reachable",
              approachCells: Object.freeze([Object.freeze({x: 0, y: 0, side: "west"})]),
              minimumReachableCells: 1
            })])
          })
        }),
        tierFootprints: Object.freeze({
          1: Object.freeze({width: 1, height: 1}),
          2: Object.freeze({
            width: 2, height: 2,
            occupiedCells: Object.freeze([
              Object.freeze({x: 1, y: 0}), Object.freeze({x: 0, y: 1}),
              Object.freeze({x: 1, y: 1})
            ])
          })
        })
      });
    }
    return visualTypes;
  }

  function uniqueItemTypes(baseTypes) {
    const uniqueTypes = {};
    Object.keys(GAMEPLAY_MANIFEST.uniqueItems || {}).forEach(function(uniqueItemId) {
      const definition = GAMEPLAY_MANIFEST.uniqueItems[uniqueItemId];
      const runtimeTypeId = definition && definition.runtimeTypeId;
      if (!runtimeTypeId || baseTypes[runtimeTypeId] || !runtimeRevision(runtimeTypeId, 1)) return;
      uniqueTypes[runtimeTypeId] = runtimeItem(runtimeTypeId, {
        id: runtimeTypeId,
        label: definition.name || runtimeTypeId,
        width: 1,
        height: 1,
        color: "unique-item",
        category: "decoration",
        rotatable: true,
        blocksMovement: true,
        uniqueItemId: uniqueItemId
      });
    });
    return uniqueTypes;
  }

  function liveStudioPathTypes(baseTypes) {
    const pathTypes = {};
    const existingAssetIds = new Set(Object.values(baseTypes).map(function(type) {
      return type && (type.runtimeAssetId || type.id);
    }));
    Object.keys(RUNTIME_MANIFEST.assets || {}).sort().forEach(function(runtimeId) {
      const family = RUNTIME_MANIFEST.assets[runtimeId];
      if (!family || family.category !== "path" || existingAssetIds.has(family.assetId)) return;
      const tier = family.tiers && family.tiers["1"];
      const revision = tier && Number.isInteger(tier.liveRevision)
        ? tier.revisions && tier.revisions[String(tier.liveRevision)]
        : null;
      if (!revision || revision.status !== "live" || !revision.buildingJoin) return;
      pathTypes[runtimeId] = runtimePathType(runtimeId, {
        id: runtimeId,
        label: revision.name || family.name || family.assetId,
        width: revision.width,
        height: revision.height,
        color: "road",
        category: "road",
        continuous: true,
        blocksMovement: false,
        roadMaterial: runtimeId,
        asset: revision.sprites && revision.sprites.down || ""
      });
    });
    return pathTypes;
  }

  const FENCE_TYPES = Object.freeze({
    campBoundaryFence: runtimeFenceType("campBoundaryFence")
  });
  const ITEM_TYPES = Object.freeze({
    ...BASE_ITEM_TYPES,
    ...liveStudioPathTypes(BASE_ITEM_TYPES),
    ...uniqueItemTypes(BASE_ITEM_TYPES),
    ...Object.keys(FENCE_TYPES).reduce(function(types, typeId) {
      if (FENCE_TYPES[typeId]) types[typeId] = FENCE_TYPES[typeId];
      return types;
    }, {}),
    ...devVisualItemTypes(BASE_ITEM_TYPES)
  });
  const CONNECTION_ORIGIN_CELLS = Object.freeze(ACTIVE_CAMP_TEMPLATE.connectionOriginCells.map(function(cell) {
    return Object.freeze({ x: cell.x, y: cell.y });
  }));
  const TERRAIN_CELL_COUNT = Object.keys(TERRITORY_ZONES).reduce(function(total, zoneId) {
    const zone = TERRITORY_ZONES[zoneId];
    return total + zone.width * zone.height;
  }, 0);
  function runtimeObstacle(runtimeTypeId, fallback) {
    const revision = runtimeRevision(runtimeTypeId, 1);
    if (!revision) return Object.freeze({...fallback, runtimeAssetId: runtimeTypeId});
    return Object.freeze({
      ...fallback,
      runtimeAssetId: runtimeTypeId,
      label: revision.name || fallback.label,
      width: revision.width,
      height: revision.height,
      minCatLevel: revision.gameplay && Number.isInteger(revision.gameplay.minCatLevel)
        ? revision.gameplay.minCatLevel
        : fallback.minCatLevel,
      durationSeconds: revision.gameplay && Number.isInteger(revision.gameplay.clearDurationSeconds)
        ? revision.gameplay.clearDurationSeconds
        : fallback.durationSeconds,
      requiredCats: revision.gameplay && Number.isInteger(revision.gameplay.requiredCats)
        ? revision.gameplay.requiredCats
        : (fallback.requiredCats || 1),
      asset: runtimeSpritePath(revision.sprites && revision.sprites.down, revision) || fallback.asset
    });
  }
  const LEGACY_TERRAIN_RUNTIME_IDS = Object.freeze(new Set([
    "junkGreenBush", "junkThornBush", "junkFlowerBush", "junkPebblePile",
    "junkStoneBlockPile", "junkTallGrass"
  ]));
  function liveStudioJunkObstacleTypes() {
    return Object.keys(RUNTIME_MANIFEST.assets || {}).sort().reduce(function(items, runtimeId) {
      const family = RUNTIME_MANIFEST.assets[runtimeId];
      if (!family || family.category !== "junk" || LEGACY_TERRAIN_RUNTIME_IDS.has(runtimeId)) return items;
      const tier = family.tiers && family.tiers["1"];
      const revision = tier && Number.isInteger(tier.liveRevision)
        ? tier.revisions && tier.revisions[String(tier.liveRevision)]
        : null;
      if (!revision || revision.status !== "live" || !revision.sprites || !revision.sprites.down) return items;
      const gameplay = revision.gameplay || {};
      items.push(Object.freeze({
        id: family.assetId || runtimeId,
        runtimeAssetId: runtimeId,
        label: revision.name || family.name || family.assetId || runtimeId,
        width: revision.width,
        height: revision.height,
        minCatLevel: Number.isInteger(gameplay.minCatLevel) ? gameplay.minCatLevel : 0,
        durationSeconds: Number.isInteger(gameplay.clearDurationSeconds) ? gameplay.clearDurationSeconds : 10 * 60,
        requiredCats: Number.isInteger(gameplay.requiredCats) ? gameplay.requiredCats : 1,
        asset: runtimeSpritePath(revision.sprites.down, revision)
      }));
      return items;
    }, []);
  }
  const LEGACY_OBSTACLE_TYPES = Object.freeze([
    runtimeObstacle("junkGreenBush", {
      id: "greenBush",
      label: "Green bush",
      width: 2,
      height: 1,
      minCatLevel: 0,
      durationSeconds: 20 * 60
    }),
    runtimeObstacle("junkThornBush", {
      id: "thornBush",
      label: "Thorny bramble bush",
      width: 2,
      height: 1,
      minCatLevel: 2,
      durationSeconds: 20 * 60
    }),
    runtimeObstacle("junkFlowerBush", {
      id: "flowerBush",
      label: "Flowering bush",
      width: 2,
      height: 1,
      minCatLevel: 0,
      durationSeconds: 20 * 60
    }),
    runtimeObstacle("junkPebblePile", {
      id: "pebblePile",
      label: "Pile of pebbles",
      width: 1,
      height: 1,
      minCatLevel: 0,
      durationSeconds: 10 * 60
    }),
    runtimeObstacle("junkStoneBlockPile", {
      id: "stoneBlockPile",
      label: "Pile of stone blocks",
      width: 2,
      height: 2,
      minCatLevel: 4,
      durationSeconds: 80 * 60
    }),
    runtimeObstacle("junkTallGrass", {
      id: "tallGrass",
      label: "Tall green grass",
      width: 1,
      height: 1,
      minCatLevel: 0,
      durationSeconds: 10 * 60
    })
  ]);
  const OBSTACLE_TYPES = Object.freeze(LEGACY_OBSTACLE_TYPES.concat(liveStudioJunkObstacleTypes()));
  const HOME_OBSTACLE_BLUEPRINT = Object.freeze(ACTIVE_CAMP_TEMPLATE.terrainPlacements
    .filter(function(placement) { return placement.zoneId === INITIAL_ZONE_ID; })
    .map(function(placement) {
      const result = { id: placement.typeId, x: placement.x, y: placement.y };
      if (placement.reward) result.reward = Object.freeze({...placement.reward});
      return Object.freeze(result);
    }));
  const INITIAL_CLEARED_CELLS = Object.freeze(ACTIVE_CAMP_TEMPLATE.initialClearedCells.slice());
  const DEMOLITION_BASE_DURATION_SECONDS = 10 * 60;

  function entier(value) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.round(number) : NaN;
  }

  function normaliserRotation(value) {
    const angle = entier(value);
    if (!Number.isFinite(angle)) return 0;
    return ((Math.round(angle / 90) * 90) % 360 + 360) % 360;
  }

  function celluleDansGrille(x, y) {
    return Number.isFinite(entier(x))
      && Number.isFinite(entier(y))
      && entier(x) >= 0
      && entier(y) >= 0
      && entier(x) < GRID_WIDTH
      && entier(y) < GRID_HEIGHT;
  }

  function cleCellule(x, y) {
    return entier(x) + ":" + entier(y);
  }

  function terrainType(typeId) {
    return TERRAIN_TYPES[typeId] || TERRAIN_TYPES[DEFAULT_TERRAIN_TYPE_ID];
  }

  function hashTerrain(type, x, y, channel) {
    let hash = (Number(type.variantSalt) >>> 0) ^ Math.imul((entier(channel) || 0) + 1, 0x27d4eb2d)
      ^ Math.imul(entier(x) + 1, 0x9e3779b1)
      ^ Math.imul(entier(y) + 1, 0x85ebca77);
    hash ^= hash >>> 16;
    hash = Math.imul(hash, 0x7feb352d);
    hash ^= hash >>> 15;
    hash = Math.imul(hash, 0x846ca68b);
    hash ^= hash >>> 16;
    return hash >>> 0;
  }

  function terrainTypeIdPourCellule(terrain, x, y) {
    if (!zoneTerrainPourCellule(x, y)) return null;
    const key = cleCellule(x, y);
    const overrides = terrain && Array.isArray(terrain.terrainTypeOverrides)
      ? terrain.terrainTypeOverrides : [];
    const override = overrides.find(function(candidate) {
      return candidate && candidate.cell === key && TERRAIN_TYPES[candidate.terrainTypeId];
    });
    return override ? override.terrainTypeId : DEFAULT_TERRAIN_TYPE_ID;
  }

  function cellulePorteDetailTerrain(type, x, y) {
    const blockX = Math.floor(entier(x) / 2);
    const blockY = Math.floor(entier(y) / 2);
    const localX = ((entier(x) % 2) + 2) % 2;
    const localY = ((entier(y) % 2) + 2) % 2;
    const localIndex = localY * 2 + localX;
    const primary = hashTerrain(type, blockX, blockY, 6) % 4;
    if (localIndex === primary) return true;
    // Every 2 x 2 world block owns one full tuft, with a bounded second tuft
    // in roughly one block out of three. This removes large empty pockets
    // without allowing dense local clusters or a repeated cell ordering.
    if (hashTerrain(type, blockX, blockY, 7) % 3 !== 0) return false;
    const secondary = (primary + 1 + (hashTerrain(type, blockX, blockY, 8) % 3)) % 4;
    return localIndex === secondary;
  }

  function terrainVisuelPourType(typeId, x, y) {
    const type = terrainType(typeId);
    const overlays = type.detailOverlays;
    const detail = cellulePorteDetailTerrain(type, x, y)
      ? overlays[hashTerrain(type, x, y, 1) % overlays.length]
      : null;
    const detailOffsetX = ((hashTerrain(type, x, y, 2) % 61) - 30) / 100;
    const detailOffsetY = ((hashTerrain(type, x, y, 3) % 61) - 30) / 100;
    // Only permanent world boundaries constrain authored terrain details.
    // Player content is deliberately absent: Paths and placeables simply
    // occlude the stable detail in the normal layer order.
    const detailFrameX = Math.max(0, Math.min(
      GRID_WIDTH - TERRAIN_DETAIL_FRAME_SIZE,
      x - TERRAIN_DETAIL_FRAME_INSET + detailOffsetX
    ));
    const detailFrameY = Math.max(0, Math.min(
      GRID_HEIGHT - TERRAIN_DETAIL_FRAME_SIZE,
      y - TERRAIN_DETAIL_FRAME_INSET + detailOffsetY
    ));
    return Object.freeze({
      terrainTypeId: type.id,
      baseTile: type.baseTile,
      detailOverlay: detail,
      detailOffsetX: detailOffsetX,
      detailOffsetY: detailOffsetY,
      detailFrameX: detailFrameX,
      detailFrameY: detailFrameY,
      detailRotation: (hashTerrain(type, x, y, 4) % 31) - 15,
      // Owner QA: keep the approved complete sprites but render them exactly
      // 30% smaller than the preceding integrated pass (0.75 * 0.70).
      detailScale: (0.78 + (hashTerrain(type, x, y, 5) % 31) / 100) * 0.525
    });
  }

  function terrainVisuelPourCellule(terrain, x, y) {
    const typeId = terrainTypeIdPourCellule(terrain, x, y);
    return typeId ? terrainVisuelPourType(typeId, x, y) : null;
  }

  function lireCleCellule(value) {
    if (typeof value !== "string" || !/^\d+:\d+$/.test(value)) return null;
    const parties = value.split(":");
    const x = entier(parties[0]);
    const y = entier(parties[1]);
    return celluleDansGrille(x, y) ? { x: x, y: y } : null;
  }

  function celluleDansZone(zone, x, y) {
    return Boolean(zone)
      && x >= zone.x
      && y >= zone.y
      && x < zone.x + zone.width
      && y < zone.y + zone.height;
  }

  function zoneTerrainPourCellule(x, y) {
    const positionX = entier(x);
    const positionY = entier(y);
    if (!celluleDansGrille(positionX, positionY)) return null;
    const ids = Object.keys(TERRITORY_ZONES);
    for (let index = 0; index < ids.length; index += 1) {
      const zone = TERRITORY_ZONES[ids[index]];
      if (celluleDansZone(zone, positionX, positionY)) return zone;
    }
    return null;
  }

  function cellulesRectangle(rectangle) {
    if (!rectangle) return [];
    const cellules = [];
    for (let y = rectangle.y; y < rectangle.y + rectangle.height; y += 1) {
      for (let x = rectangle.x; x < rectangle.x + rectangle.width; x += 1) {
        if (celluleDansGrille(x, y)) cellules.push({ x: x, y: y });
      }
    }
    return cellules;
  }

  function creerLayoutObstacles() {
    return Object.freeze(ACTIVE_CAMP_TEMPLATE.terrainPlacements.map(function(definition) {
      const type = OBSTACLE_TYPES.find(function(candidate) {
        return candidate.id === definition.typeId;
      });
      if (!type) return null;
      const cells = cellulesRectangle({
        x: definition.x,
        y: definition.y,
        width: type.width,
        height: type.height
      });
      return Object.freeze({
        uid: definition.uid,
        id: type.id,
        label: type.label,
        width: type.width,
        height: type.height,
        minCatLevel: type.minCatLevel,
        durationSeconds: type.durationSeconds,
        requiredCats: type.requiredCats || 1,
        runtimeAssetId: type.runtimeAssetId || "",
        reward: definition.reward ? Object.freeze({...definition.reward}) : null,
        asset: type.asset,
        zoneId: definition.zoneId,
        x: definition.x,
        y: definition.y,
        cells: Object.freeze(cells.map(function(cell) {
          return Object.freeze({ x: cell.x, y: cell.y });
        }))
      });
    }).filter(Boolean));
  }

  const OBSTACLE_LAYOUT = creerLayoutObstacles();
  const OBSTACLE_BY_CELL_KEY = Object.freeze(OBSTACLE_LAYOUT.reduce(function(index, obstacle) {
    obstacle.cells.forEach(function(cellule) {
      index[cleCellule(cellule.x, cellule.y)] = obstacle;
    });
    return index;
  }, {}));

  function creerTerrainInitial() {
    return {
      version: ACTIVE_CAMP_TEMPLATE.terrainVersion,
      claimedZoneIds: ACTIVE_CAMP_TEMPLATE.zones.filter(function(zone) { return zone.initial; }).map(function(zone) { return zone.id; }),
      clearedCells: INITIAL_CLEARED_CELLS.slice(),
      terrainTypeOverrides: []
    };
  }

  // Placement checks normalise the same terrain for every tested cell
  // (ticket #380). The last results are remembered by content: template
  // terrain version, conquered zones, cleared cells and terrain overrides.
  // The result becomes saved game state, so every caller gets its own copy.
  // An input that is not plain string data is computed without the memo.
  const TERRAIN_MEMO_SIZE = 8;
  const terrainMemo = new Map();

  function cleMemoTerrain(source) {
    let simple = true;
    const chaines = function(liste) {
      if (!Array.isArray(liste)) return null;
      const valeurs = [];
      liste.forEach(function(valeur) {
        if (typeof valeur === "string") valeurs.push(valeur);
        else simple = false;
      });
      return valeurs;
    };
    const overrides = Array.isArray(source.terrainTypeOverrides) ? [] : null;
    if (overrides) {
      source.terrainTypeOverrides.forEach(function(override) {
        if (!override || typeof override !== "object") return;
        if (Object.getPrototypeOf(override) !== Object.prototype
            || typeof override.cell !== "string" || typeof override.terrainTypeId !== "string") {
          simple = false;
          return;
        }
        overrides.push(override.cell, override.terrainTypeId);
      });
    }
    const cle = JSON.stringify([
      ACTIVE_CAMP_TEMPLATE.terrainVersion,
      chaines(source.claimedZoneIds),
      chaines(source.clearedCells),
      overrides
    ]);
    return simple ? cle : null;
  }

  function copierTerrainNormalise(terrain) {
    return {
      version: terrain.version,
      claimedZoneIds: terrain.claimedZoneIds.slice(),
      clearedCells: terrain.clearedCells.slice(),
      terrainTypeOverrides: terrain.terrainTypeOverrides.map(function(override) {
        return {cell: override.cell, terrainTypeId: override.terrainTypeId};
      })
    };
  }

  function normaliserTerrain(value) {
    const source = value && typeof value === "object" ? value : {};
    const cle = cleMemoTerrain(source);
    if (cle === null) return calculerTerrainNormalise(source);
    let resultat = terrainMemo.get(cle);
    if (resultat) {
      terrainMemo.delete(cle);
    } else {
      resultat = calculerTerrainNormalise(source);
      if (terrainMemo.size >= TERRAIN_MEMO_SIZE) terrainMemo.delete(terrainMemo.keys().next().value);
    }
    terrainMemo.set(cle, resultat);
    return copierTerrainNormalise(resultat);
  }

  function calculerTerrainNormalise(source) {
    const zonesConquises = new Set([INITIAL_ZONE_ID]);
    if (Array.isArray(source.claimedZoneIds)) {
      source.claimedZoneIds.forEach(function(zoneId) {
        if (TERRITORY_ZONES[zoneId]) zonesConquises.add(zoneId);
      });
    }
    const cellulesLibres = new Set(creerTerrainInitial().clearedCells);
    if (Array.isArray(source.clearedCells)) {
      source.clearedCells.forEach(function(cle) {
        const cellule = lireCleCellule(cle);
        const zone = cellule && zoneTerrainPourCellule(cellule.x, cellule.y);
        if (zone && zonesConquises.has(zone.id)) cellulesLibres.add(cleCellule(cellule.x, cellule.y));
      });
    }
    Array.from(cellulesLibres).forEach(function(cle) {
      const obstacle = OBSTACLE_BY_CELL_KEY[cle];
      if (!obstacle || !zonesConquises.has(obstacle.zoneId)) return;
      obstacle.cells.forEach(function(cellule) {
        cellulesLibres.add(cleCellule(cellule.x, cellule.y));
      });
    });
    const terrainTypeOverrides = new Map();
    if (Array.isArray(source.terrainTypeOverrides)) {
      source.terrainTypeOverrides.forEach(function(override) {
        if (!override || typeof override !== "object") return;
        const cell = lireCleCellule(override.cell);
        const typeId = typeof override.terrainTypeId === "string" ? override.terrainTypeId : "";
        if (!cell || !zoneTerrainPourCellule(cell.x, cell.y) || !TERRAIN_TYPES[typeId]) return;
        const key = cleCellule(cell.x, cell.y);
        if (typeId === DEFAULT_TERRAIN_TYPE_ID) terrainTypeOverrides.delete(key);
        else terrainTypeOverrides.set(key, {cell: key, terrainTypeId: typeId});
      });
    }
    return {
      version: ACTIVE_CAMP_TEMPLATE.terrainVersion,
      claimedZoneIds: Object.keys(TERRITORY_ZONES).filter(function(zoneId) {
        return zonesConquises.has(zoneId);
      }),
      clearedCells: Array.from(cellulesLibres).sort(function(a, b) {
        const celluleA = lireCleCellule(a);
        const celluleB = lireCleCellule(b);
        return celluleA.y - celluleB.y || celluleA.x - celluleB.x;
      }),
      terrainTypeOverrides: Array.from(terrainTypeOverrides.values()).sort(function(a, b) {
        const celluleA = lireCleCellule(a.cell);
        const celluleB = lireCleCellule(b.cell);
        return celluleA.y - celluleB.y || celluleA.x - celluleB.x;
      })
    };
  }

  function remplacerTerrainCellule(terrain, x, y, typeId) {
    const cell = zoneTerrainPourCellule(x, y) ? cleCellule(x, y) : "";
    if (!cell || !TERRAIN_TYPES[typeId]) {
      return {valide: false, raison: "Unknown terrain cell or type.", terrain: normaliserTerrain(terrain)};
    }
    const normalise = normaliserTerrain(terrain);
    const overrides = normalise.terrainTypeOverrides.filter(function(candidate) {
      return candidate.cell !== cell;
    });
    if (typeId !== DEFAULT_TERRAIN_TYPE_ID) {
      overrides.push({cell: cell, terrainTypeId: typeId});
    }
    normalise.terrainTypeOverrides = overrides;
    return {valide: true, raison: "", terrain: normaliserTerrain(normalise)};
  }

  function estZoneConquise(terrain, zoneId) {
    const normalise = normaliserTerrain(terrain);
    return normalise.claimedZoneIds.includes(zoneId);
  }

  function estCelluleConstructible(terrain, x, y) {
    if (!celluleDansGrille(x, y)) return false;
    const normalise = normaliserTerrain(terrain);
    const zone = zoneTerrainPourCellule(x, y);
    return Boolean(zone)
      && normalise.claimedZoneIds.includes(zone.id)
      && normalise.clearedCells.includes(cleCellule(x, y));
  }

  function cellulesVoisines(x, y) {
    return [
      { x: x, y: y - 1 },
      { x: x + 1, y: y },
      { x: x, y: y + 1 },
      { x: x - 1, y: y }
    ].filter(function(cellule) {
      return celluleDansGrille(cellule.x, cellule.y);
    });
  }

  function peutDebroussailler(terrain, x, y) {
    const positionX = entier(x);
    const positionY = entier(y);
    const zone = zoneTerrainPourCellule(positionX, positionY);
    const normalise = normaliserTerrain(terrain);
    if (!zone) return { valide: false, raison: "This cell is outside the camp." };
    if (!normalise.claimedZoneIds.includes(zone.id)) {
      return { valide: false, raison: "Conquer this territory before clearing it." };
    }
    if (normalise.clearedCells.includes(cleCellule(positionX, positionY))) {
      return { valide: false, raison: "This cell is already clear." };
    }
    const obstacle = OBSTACLE_BY_CELL_KEY[cleCellule(positionX, positionY)];
    if (!obstacle) return { valide: false, raison: "There is nothing to clear here." };
    const cellulesObstacle = new Set(obstacle.cells.map(function(cellule) {
      return cleCellule(cellule.x, cellule.y);
    }));
    const cellulesLibres = new Set(normalise.clearedCells);
    const toucheTerrainLibre = obstacle.cells.some(function(celluleObstacle) {
      return cellulesVoisines(celluleObstacle.x, celluleObstacle.y).some(function(cellule) {
        const cle = cleCellule(cellule.x, cellule.y);
        return !cellulesObstacle.has(cle) && cellulesLibres.has(cle);
      });
    });
    return toucheTerrainLibre
      ? { valide: true, raison: "", obstacle: obstacle }
      : { valide: false, raison: "Clear a neighboring cell first." };
  }

  function debroussaillerTerrain(terrain, x, y) {
    const resultat = peutDebroussailler(terrain, x, y);
    if (!resultat.valide) {
      return { valide: false, raison: resultat.raison, terrain: normaliserTerrain(terrain) };
    }
    const normalise = normaliserTerrain(terrain);
    resultat.obstacle.cells.forEach(function(cellule) {
      normalise.clearedCells.push(cleCellule(cellule.x, cellule.y));
    });
    return {
      valide: true,
      raison: "",
      obstacle: resultat.obstacle,
      terrain: normaliserTerrain(normalise)
    };
  }

  function peutConquerirZone(terrain, zoneId) {
    const zone = TERRITORY_ZONES[zoneId];
    if (!zone) return { valide: false, raison: "Unknown territory." };
    if (estZoneConquise(terrain, zoneId)) {
      return { valide: false, raison: "This territory is already part of the camp." };
    }
    const toucheFrontiereLibre = cellulesRectangle(zone).some(function(cellule) {
      return cellulesVoisines(cellule.x, cellule.y).some(function(voisine) {
        return !celluleDansZone(zone, voisine.x, voisine.y)
          && estCelluleConstructible(terrain, voisine.x, voisine.y);
      });
    });
    return toucheFrontiereLibre
      ? { valide: true, raison: "" }
      : { valide: false, raison: "Clear a path to this territory first." };
  }

  function conquerirZoneTerrain(terrain, zoneId) {
    const resultat = peutConquerirZone(terrain, zoneId);
    if (!resultat.valide) {
      return { valide: false, raison: resultat.raison, terrain: normaliserTerrain(terrain) };
    }
    const normalise = normaliserTerrain(terrain);
    normalise.claimedZoneIds.push(zoneId);
    return { valide: true, raison: "", terrain: normaliserTerrain(normalise) };
  }

  function obstacleCellule(terrain, x, y) {
    const normalise = normaliserTerrain(terrain);
    const obstacle = OBSTACLE_BY_CELL_KEY[cleCellule(x, y)];
    if (!obstacle || !normalise.claimedZoneIds.includes(obstacle.zoneId)) return null;
    const cellulesLibres = new Set(normalise.clearedCells);
    return obstacle.cells.some(function(cellule) {
      return !cellulesLibres.has(cleCellule(cellule.x, cellule.y));
    }) ? obstacle : null;
  }

  function dureeDemolitionObstacle(obstacle) {
    if (obstacle && Number.isFinite(obstacle.durationSeconds) && obstacle.durationSeconds > 0) {
      return obstacle.durationSeconds;
    }
    const cellules = obstacle && Array.isArray(obstacle.cells)
      ? obstacle.cells.length
      : 0;
    if (cellules < 1) return 0;
    return DEMOLITION_BASE_DURATION_SECONDS * Math.pow(2, cellules - 1);
  }

  function obstaclesTerrain(terrain) {
    const normalise = normaliserTerrain(terrain);
    const zonesConquises = new Set(normalise.claimedZoneIds);
    const cellulesLibres = new Set(normalise.clearedCells);
    return OBSTACLE_LAYOUT.filter(function(obstacle) {
      return zonesConquises.has(obstacle.zoneId)
        && obstacle.cells.some(function(cellule) {
          return !cellulesLibres.has(cleCellule(cellule.x, cellule.y));
        });
    });
  }

  function adapterTerrainAuLayout(terrain, layout) {
    const normalise = normaliserTerrain(terrain);
    const zonesConquises = new Set(normalise.claimedZoneIds);
    const cellulesLibres = new Set(normalise.clearedCells);
    (Array.isArray(layout) ? layout : []).forEach(function(item) {
      cellulesOccupeesItem(item).forEach(function(cellule) {
        const zone = zoneTerrainPourCellule(cellule.x, cellule.y);
        if (!zone) return;
        zonesConquises.add(zone.id);
        cellulesLibres.add(cleCellule(cellule.x, cellule.y));
      });
    });
    return normaliserTerrain({
      claimedZoneIds: Array.from(zonesConquises),
      clearedCells: Array.from(cellulesLibres),
      terrainTypeOverrides: normalise.terrainTypeOverrides
    });
  }

  function dimensionsType(typeOuId, rotation, tier) {
    const type = typeof typeOuId === "string" ? ITEM_TYPES[typeOuId] : typeOuId;
    if (!type) return null;
    return campConnectivity.dimensionsType(type, rotation, tier);
  }

  function cellulesOccupeesItem(item, requestedTier) {
    if (!item) return [];
    const typeId = LEGACY_TYPE_ALIASES[item.type] || item.type;
    const type = ITEM_TYPES[typeId];
    return campConnectivity.cellulesOccupeesItem(item, type, requestedTier);
  }

  function cellulesReserveesItem(item) {
    if (!item) return [];
    const typeId = LEGACY_TYPE_ALIASES[item.type] || item.type;
    return campConnectivity.cellulesReserveesItem(item, ITEM_TYPES[typeId]);
  }

  function rectangleItem(item) {
    const typeId = item && (LEGACY_TYPE_ALIASES[item.type] || item.type);
    const type = typeId && ITEM_TYPES[typeId];
    if (!type) return null;
    const dimensions = dimensionsType(type, item.rotation, item.tier || 1);
    return {
      x: entier(item.x),
      y: entier(item.y),
      width: dimensions.width,
      height: dimensions.height
    };
  }

  function rectanglesSeChevauchent(a, b) {
    return a.x < b.x + b.width
      && a.x + a.width > b.x
      && a.y < b.y + b.height
      && a.y + a.height > b.y;
  }

  function testerPlacement(layout, typeId, x, y, ignoreUid, rotation, terrain, tier) {
    const type = ITEM_TYPES[typeId];
    const positionX = entier(x);
    const positionY = entier(y);
    if (!type) return { valide: false, raison: "Unknown prototype item." };
    if (!Number.isFinite(positionX) || !Number.isFinite(positionY)) {
      return { valide: false, raison: "Choose a grid position." };
    }

    const dimensions = dimensionsType(type, rotation, tier || 1);
    const rectangle = {
      x: positionX,
      y: positionY,
      width: dimensions.width,
      height: dimensions.height
    };
    if (
      rectangle.x < 0
      || rectangle.y < 0
      || rectangle.x + rectangle.width > GRID_WIDTH
      || rectangle.y + rectangle.height > GRID_HEIGHT
    ) {
      return { valide: false, raison: "This item would extend outside the camp." };
    }
    const candidateOccupiedCells = campConnectivity.cellulesOccupeesItem(
      {x: positionX, y: positionY, rotation: rotation, tier: tier || 1},
      type
    );
    if (
      terrain
      && candidateOccupiedCells.some(function(cellule) {
        return !estCelluleConstructible(terrain, cellule.x, cellule.y);
      })
    ) {
      return { valide: false, raison: "Clear and claim every cell under this item first." };
    }

    const elements = Array.isArray(layout) ? layout : [];
    const candidateCellKeys = new Set(candidateOccupiedCells.map(function(cell) {
      return cleCellule(cell.x, cell.y);
    }));
    for (let index = 0; index < elements.length; index += 1) {
      const autre = elements[index];
      if (!autre || autre.uid === ignoreUid) continue;
      if (cellulesReserveesItem(autre).some(function(cell) { return candidateCellKeys.has(cleCellule(cell.x, cell.y)); })) {
        const autreType = ITEM_TYPES[autre.type];
        return {
          valide: false,
          raison: "This space is occupied by " + (autreType ? autreType.label : "another item") + "."
        };
      }
    }

    return { valide: true, raison: "" };
  }

  // Deterministic fixture/search seam built on the same placement and access
  // authorities as player placement. It never mutates the supplied layout.
  function trouverPlacementFonctionnel(layout, typeId, tier, terrain, options) {
    const type = ITEM_TYPES[typeId];
    const targetTier = Number(tier);
    const config = options && typeof options === "object" ? options : {};
    if (!type || !Number.isInteger(targetTier) || targetTier < 1) return null;
    const elements = Array.isArray(layout) ? layout : [];
    const uid = typeof config.uid === "string" && config.uid
      ? config.uid : "dev-canonical-" + typeId + "-t" + targetTier;
    if (elements.some(function(item) { return item && item.uid === uid; })) return null;
    const rotations = type.rotatable ? [0, 90, 180, 270] : [0];
    const before = evaluerConnexionsLayout(elements, terrain);
    const activeUids = Object.keys(before.byItem || {}).filter(function(itemUid) {
      return before.byItem[itemUid] && before.byItem[itemUid].active;
    });
    for (let rotationIndex = 0; rotationIndex < rotations.length; rotationIndex += 1) {
      const rotation = rotations[rotationIndex];
      for (let y = 0; y < GRID_HEIGHT; y += 1) {
        for (let x = 0; x < GRID_WIDTH; x += 1) {
          const placement = testerPlacement(
            elements, typeId, x, y, null, rotation, terrain, targetTier
          );
          if (!placement.valide) continue;
          const candidate = {
            uid: uid, type: typeId, x: x, y: y,
            tier: targetTier, construit: true
          };
          if (type.rotatable) candidate.rotation = rotation;
          const evaluation = evaluerConnexionsLayout(elements.concat([candidate]), terrain);
          if (!(evaluation.byItem[uid] && evaluation.byItem[uid].active)) continue;
          if (!activeUids.every(function(itemUid) {
            return evaluation.byItem[itemUid] && evaluation.byItem[itemUid].active;
          })) continue;
          return Object.freeze({
            item: Object.freeze(candidate),
            dimensions: Object.freeze(dimensionsType(type, rotation, targetTier)),
            occupiedCells: Object.freeze(cellulesOccupeesItem(candidate).map(function(cell) {
              return Object.freeze({x: cell.x, y: cell.y});
            })),
            access: campConnectivity.resoudreAccesType(type, targetTier)
          });
        }
      }
    }
    return null;
  }

  // Ticket #396: a persisted item is never dropped for a placement reason. An
  // item whose footprint no longer fits (overlap, boundary, terrain) keeps its
  // position, rotation and state; diagnostiquerPlacementsLayout derives it so
  // the player is told and moves it. Only entries that cannot be represented
  // at all (not an object, unknown type, duplicate uid, no grid coordinate)
  // are discarded here.
  function normaliserLayout(value) {
    if (!Array.isArray(value)) return [];
    const layout = [];
    value.forEach(function(item, index) {
      if (!item || typeof item !== "object") return;
      const typeId = LEGACY_TYPE_ALIASES[item.type] || item.type;
      if (!ITEM_TYPES[typeId]) return;
      const uid = typeof item.uid === "string" && item.uid
        ? item.uid
        : "camp-import-" + index;
      if (layout.some(function(existing) { return existing.uid === uid; })) return;
      const x = entier(item.x);
      const y = entier(item.y);
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      const type = ITEM_TYPES[typeId];
      const rotation = type.rotatable ? normaliserRotation(item.rotation) : 0;
      const tier = Number.isInteger(item.tier) && item.tier > 0 ? item.tier : 1;
      const normalise = {
        uid: uid,
        type: typeId,
        x: x,
        y: y,
        tier: tier
      };
      if (type.rotatable) normalise.rotation = rotation;
      if (type.category === "house" || type.category === "building"
          || type.category === "decoration") {
        // Building and Decoration saves predate the explicit `construit` flag.
        // Preserve an in-progress false value, while treating older completed
        // layouts as built so reload reconciliation does not regress them.
        normalise.construit = type.category === "building" || type.category === "decoration"
          ? item.construit !== false
          : item.construit === true;
        if (Number.isInteger(item.lawRank) && item.lawRank > 0) normalise.lawRank = item.lawRank;
        if (item.paidCosts && typeof item.paidCosts === "object" && !Array.isArray(item.paidCosts)) {
          normalise.paidCosts = Object.keys(item.paidCosts).reduce(function(costs, resourceId) {
            const valeur = Number(item.paidCosts[resourceId]);
            if (Number.isFinite(valeur) && valeur >= 0) costs[resourceId] = valeur;
            return costs;
          }, {});
        }
      }
      const sticker = item.sticker ? normaliserStickerSelection(item.sticker, type) : null;
      if (sticker) normalise.sticker = sticker;
      layout.push(normalise);
    });
    return layout;
  }

  // Derived, never persisted: the items whose current place fails the same
  // placement rule as a player move (every other item keeps its cells).
  function diagnostiquerPlacementsLayout(layout, terrain) {
    const elements = Array.isArray(layout) ? layout : [];
    return Object.freeze(elements.map(function(item) {
      if (!item || !ITEM_TYPES[item.type]) return null;
      const resultat = testerPlacement(
        elements, item.type, item.x, item.y, item.uid,
        item.rotation, terrain, item.tier || 1
      );
      return resultat.valide ? null : Object.freeze({
        uid: item.uid, type: item.type, raison: resultat.raison
      });
    }).filter(Boolean));
  }

  function directionAccesItem(cellule, item) {
    const rectangle = rectangleItem(item);
    if (!cellule || !rectangle) return "south";
    if (cellule.y < rectangle.y) return "north";
    if (cellule.x >= rectangle.x + rectangle.width) return "east";
    if (cellule.y >= rectangle.y + rectangle.height) return "south";
    if (cellule.x < rectangle.x) return "west";
    return "south";
  }

  function directionOpposee(direction) {
    return {
      north: "south",
      east: "west",
      south: "north",
      west: "east"
    }[direction] || "north";
  }

  function arrondirGeometrieRaccord(value) {
    return Math.round(Number(value) * 1000000) / 1000000;
  }

  function signatureRaccordItem(item) {
    if (!item) return "";
    return [
      item.type,
      item.tier || 1,
      entier(item.x),
      entier(item.y),
      normaliserRotation(item.rotation)
    ].join(":");
  }

  function raccordsRouteItem(layout, item, routesIndexees) {
    const type = item && ITEM_TYPES[item.type];
    const access = campConnectivity.resoudreAccesType(type, item && item.tier || 1);
    if (!type || !access || !Array.isArray(access.ports)) return [];
    const contexteRenduRoutes = routesIndexees
      && routesIndexees.routesParCellule instanceof Map
      ? routesIndexees
      : null;
    if (
      contexteRenduRoutes
      && item
      && item.uid
      && contexteRenduRoutes.raccordsParItemUid instanceof Map
      && contexteRenduRoutes.raccordsParItemUid.has(item.uid)
    ) {
      const entreeIndexee = contexteRenduRoutes.raccordsParItemUid.get(item.uid);
      if (entreeIndexee.signature === signatureRaccordItem(item)) {
        return entreeIndexee.raccords;
      }
    }
    const routesParCellule = contexteRenduRoutes
      ? contexteRenduRoutes.routesParCellule
      : routesIndexees instanceof Map
        ? routesIndexees
        : new Map();
    if (!contexteRenduRoutes && !(routesIndexees instanceof Map)) {
      (Array.isArray(layout) ? layout : []).forEach(function(entree) {
        const routeType = entree && ITEM_TYPES[entree.type];
        if (!routeType || routeType.category !== "road") return;
        campConnectivity.cellulesOccupeesItem(entree, routeType).forEach(function(cell) {
          routesParCellule.set(cleCellule(cell.x, cell.y), routeType);
        });
      });
    }
    const portsCalcules = campConnectivity.portsItem(item, type);
    const rectangle = rectangleItem(item);
    if (!rectangle) return [];
    const cellulesCandidates = [];
    portsCalcules.forEach(function(portCalcule) {
      portCalcule.cells.forEach(function(cellule) {
        const routeType = routesParCellule.get(cleCellule(cellule.x, cellule.y));
        const visuel = routeType && routeType.buildingJoin;
        if (!routeType || !visuel) return;
        const direction = cellule.side || directionAccesItem(cellule, item);
        const axeVertical = direction === "north" || direction === "south";
        const ancrageAutomatique = axeVertical
          ? (cellule.x - rectangle.x + 0.5) / rectangle.width
          : (cellule.y - rectangle.y + 0.5) / rectangle.height;
        cellulesCandidates.push({
          portId: portCalcule.id,
          cell: { x: cellule.x, y: cellule.y },
          direction: direction,
          material: routeType.roadMaterial || routeType.id,
          profile: routeType.pathProfile === "constructed" ? "constructed" : "organic",
          sprite: routeType.asset || "",
          constructedAtlas: routeType.constructedAtlas || null,
          visual: visuel,
          sourceCellCount: portCalcule.cells.length,
          automaticAnchor: ancrageAutomatique
      });
      });
    });
    const candidatesUniques = new Map();
    cellulesCandidates.forEach(function(candidate) {
      const key = [
        candidate.direction, candidate.material, candidate.profile,
        candidate.cell.x, candidate.cell.y
      ].join(":");
      const existant = candidatesUniques.get(key);
      if (!existant) {
        candidatesUniques.set(key, candidate);
        return;
      }
      existant.sourceCellCount = Math.max(
        existant.sourceCellCount,
        candidate.sourceCellCount
      );
    });
    const groupesParVisuel = new Map();
    candidatesUniques.forEach(function(candidate) {
      const key = JSON.stringify([
        candidate.direction, candidate.material, candidate.sprite, candidate.profile
      ]);
      if (!groupesParVisuel.has(key)) groupesParVisuel.set(key, []);
      groupesParVisuel.get(key).push(candidate);
    });
    const groupesContigus = [];
    groupesParVisuel.forEach(function(candidates) {
      const axeVertical = candidates[0].direction === "north"
        || candidates[0].direction === "south";
      candidates.sort(function(a, b) {
        return axeVertical
          ? a.cell.x - b.cell.x || a.cell.y - b.cell.y
          : a.cell.y - b.cell.y || a.cell.x - b.cell.x;
      });
      let groupe = [];
      candidates.forEach(function(candidate) {
        const precedente = groupe[groupe.length - 1];
        const adjacent = precedente && (axeVertical
          ? candidate.cell.y === precedente.cell.y
            && candidate.cell.x === precedente.cell.x + 1
          : candidate.cell.x === precedente.cell.x
            && candidate.cell.y === precedente.cell.y + 1);
        if (precedente && !adjacent) {
          groupesContigus.push(groupe);
          groupe = [];
        }
        groupe.push(candidate);
      });
      if (groupe.length) groupesContigus.push(groupe);
    });
    const raccords = [];
    groupesContigus.forEach(function(cellulesRaccordees) {
      const premier = cellulesRaccordees[0];
      const visuel = premier.visual;
      if (premier.profile === "constructed") {
        // One local rectangle joins the approach tile's painted edge. Organic
        // offsets are footprint-relative and can stop short of an atlas cap.
        const vertical = premier.direction === "north" || premier.direction === "south";
        const merged = cellulesRaccordees.length > 1 && visuel.merged;
        const width = merged ? Number(visuel.maxWidth) : Number(visuel.width);
        const length = merged ? Number(visuel.merged.length) : Number(visuel.length);
        const center = cellulesRaccordees.reduce(function(sum, entry) {
          return sum + (vertical ? entry.cell.x : entry.cell.y) + 0.5;
        }, 0) / cellulesRaccordees.length;
        const reach = 0.12; // Past the 8% atlas inset; the road paints above it.
        const cell = premier.cell;
        const x = vertical ? center - width / 2 : premier.direction === "east"
          ? cell.x + reach - length : cell.x + 1 - reach;
        const y = !vertical ? center - width / 2 : premier.direction === "south"
          ? cell.y + reach - length : cell.y + 1 - reach;
        const boxWidth = vertical ? width : length;
        const boxHeight = vertical ? length : width;
        // Register the existing one-cell atlas material to this approach cell,
        // not to the connector's center. No world texture or saved phase.
        const texture = Number(visuel.textureScaleCells);
        const position = function(origin, start, size) {
          return size === texture ? 0 : arrondirGeometrieRaccord((origin - start) / (size - texture) * 100);
        };
        raccords.push({
          portId: premier.portId, cell: cell,
          cells: cellulesRaccordees.map(function(entry) { return entry.cell; }),
          direction: premier.direction, material: premier.material, profile: premier.profile,
          sprite: premier.constructedAtlas?.buildingJoin?.[merged ? "merged" : "single"]?.[premier.direction],
          shape: merged ? "merged-cone" : undefined,
          anchor: vertical ? (center - rectangle.x) / rectangle.width : (center - rectangle.y) / rectangle.height,
          width: width / (vertical ? rectangle.width : rectangle.height),
          length: length / (vertical ? rectangle.height : rectangle.width), innerRatio: 1,
          atlasBox: { x: (x - rectangle.x) / rectangle.width, y: (y - rectangle.y) / rectangle.height,
            width: boxWidth / rectangle.width, height: boxHeight / rectangle.height },
          textureX: texture / boxWidth * 100, textureY: texture / boxHeight * 100,
          texturePositionX: position(cell.x, x, boxWidth), texturePositionY: position(cell.y, y, boxHeight)
        });
        return;
      }
      if (cellulesRaccordees.length > 1 && visuel.merged) {
        const axeVertical = premier.direction === "north"
          || premier.direction === "south";
        const largeurCellules = Math.min(
          Number(visuel.maxWidth),
          cellulesRaccordees.length - 2 * Number(visuel.merged.outerInset)
        );
        const largeurInterieureCellules = Math.min(
          largeurCellules,
          Number(visuel.merged.innerWidth)
        );
        const longueurCellules = Number(visuel.merged.length);
        const tailleAxeTransversal = axeVertical
          ? rectangle.width
          : rectangle.height;
        const tailleAxeLongitudinal = axeVertical
          ? rectangle.height
          : rectangle.width;
        const ancrage = cellulesRaccordees.reduce(function(total, raccord) {
          return total + raccord.automaticAnchor;
        }, 0) / cellulesRaccordees.length;
        const referenceTextureCellules = Number(visuel.textureScaleCells) || 1.394;
        raccords.push({
          portId: premier.portId,
          cell: premier.cell,
          cells: cellulesRaccordees.map(function(raccord) { return raccord.cell; }),
          direction: premier.direction,
          material: premier.material,
          profile: premier.profile,
          sprite: premier.constructedAtlas?.buildingJoin?.merged?.[premier.direction]
            || premier.sprite,
          shape: "merged-cone",
          anchor: Math.max(0, Math.min(1, ancrage)),
          width: Math.max(0.02, Math.min(
            1,
            largeurCellules / tailleAxeTransversal
          )),
          innerRatio: Math.max(0.08, Math.min(
            1,
            largeurInterieureCellules / largeurCellules
          )),
          length: Math.max(0.02, Math.min(
            1,
            longueurCellules / tailleAxeLongitudinal
          )),
          textureX: arrondirGeometrieRaccord(referenceTextureCellules
            / (axeVertical ? largeurCellules : longueurCellules) * 100),
          textureY: arrondirGeometrieRaccord(referenceTextureCellules
            / (axeVertical ? longueurCellules : largeurCellules) * 100)
        });
        return;
      }
      cellulesRaccordees.forEach(function(raccordCellule) {
        const visuelCellule = raccordCellule.visual;
        const direction = raccordCellule.direction;
        const axeVertical = direction === "north" || direction === "south";
        const largeurCellules = Number(visuelCellule.width);
        const longueurCellules = raccordCellule.sourceCellCount > 1
          ? Number(visuelCellule.multiCellLength)
          : Number(visuelCellule.length);
        const tailleAxeTransversal = axeVertical
          ? rectangle.width
          : rectangle.height;
        const tailleAxeLongitudinal = axeVertical
          ? rectangle.height
          : rectangle.width;
        const referenceTextureCellules = Number(visuelCellule.textureScaleCells);
        raccords.push({
          portId: raccordCellule.portId,
          cell: raccordCellule.cell,
          direction: direction,
          material: raccordCellule.material,
          profile: raccordCellule.profile,
          sprite: raccordCellule.constructedAtlas?.buildingJoin?.single?.[direction]
            || raccordCellule.sprite,
          anchor: Math.max(0, Math.min(1, raccordCellule.automaticAnchor)),
          width: Math.max(0.02, Math.min(
            1,
            largeurCellules / tailleAxeTransversal
          )),
          length: Math.max(0.02, Math.min(
            1,
            longueurCellules / tailleAxeLongitudinal
          )),
          textureX: arrondirGeometrieRaccord(referenceTextureCellules
            / (axeVertical ? largeurCellules : longueurCellules) * 100),
          textureY: arrondirGeometrieRaccord(referenceTextureCellules
            / (axeVertical ? longueurCellules : largeurCellules) * 100)
        });
      });
    });
    return raccords;
  }

  function creerContexteRenduRoutes(layout) {
    const layoutNormalise = Array.isArray(layout) ? layout : [];
    const routesParCellule = new Map();
    layoutNormalise.forEach(function(item) {
      const routeType = item && ITEM_TYPES[item.type];
      if (!routeType || routeType.category !== "road") return;
      campConnectivity.cellulesOccupeesItem(item, routeType).forEach(function(cell) {
        routesParCellule.set(cleCellule(cell.x, cell.y), routeType);
      });
    });
    const raccordsParItemUid = new Map();
    const raccordsParCelluleRoute = new Map();
    layoutNormalise.forEach(function(item) {
      const raccords = raccordsRouteItem(layoutNormalise, item, routesParCellule);
      if (item && item.uid) {
        raccordsParItemUid.set(item.uid, {
          signature: signatureRaccordItem(item),
          raccords: raccords
        });
      }
      raccords.forEach(function(raccord) {
        const cellules = Array.isArray(raccord.cells)
          ? raccord.cells
          : [raccord.cell];
        cellules.forEach(function(cellule) {
          const key = cleCellule(cellule.x, cellule.y);
          if (!raccordsParCelluleRoute.has(key)) {
            raccordsParCelluleRoute.set(key, {
              directions: new Set(),
              directionsFusionnees: new Set()
            });
          }
          const indexCellule = raccordsParCelluleRoute.get(key);
          const direction = directionOpposee(raccord.direction);
          indexCellule.directions.add(direction);
          if (raccord.shape === "merged-cone") {
            indexCellule.directionsFusionnees.add(direction);
          }
        });
      });
    });
    return {
      routesParCellule: routesParCellule,
      raccordsParItemUid: raccordsParItemUid,
      raccordsParCelluleRoute: raccordsParCelluleRoute
    };
  }

  function connexionsRoute(layout, x, y, contexteRenduRoutes) {
    const contexte = contexteRenduRoutes
      && contexteRenduRoutes.routesParCellule instanceof Map
      && contexteRenduRoutes.raccordsParCelluleRoute instanceof Map
      ? contexteRenduRoutes
      : creerContexteRenduRoutes(layout);
    const routesParCellule = contexte.routesParCellule;
    const positionX = entier(x);
    const positionY = entier(y);
    const raccordsCellule = contexte.raccordsParCelluleRoute.get(
      cleCellule(positionX, positionY)
    );
    const connexionsBatiments = raccordsCellule
      ? raccordsCellule.directions
      : new Set();
    const connexionsBatimentsFusionnees = raccordsCellule
      ? raccordsCellule.directionsFusionnees
      : new Set();
    const roadNorth = routesParCellule.has(positionX + ":" + (positionY - 1));
    const roadEast = routesParCellule.has((positionX + 1) + ":" + positionY);
    const roadSouth = routesParCellule.has(positionX + ":" + (positionY + 1));
    const roadWest = routesParCellule.has((positionX - 1) + ":" + positionY);
    const buildingNorth = connexionsBatiments.has("north");
    const buildingEast = connexionsBatiments.has("east");
    const buildingSouth = connexionsBatiments.has("south");
    const buildingWest = connexionsBatiments.has("west");
    const mergedBuildingNorth = connexionsBatimentsFusionnees.has("north");
    const mergedBuildingEast = connexionsBatimentsFusionnees.has("east");
    const mergedBuildingSouth = connexionsBatimentsFusionnees.has("south");
    const mergedBuildingWest = connexionsBatimentsFusionnees.has("west");
    const north = roadNorth || buildingNorth;
    const east = roadEast || buildingEast;
    const south = roadSouth || buildingSouth;
    const west = roadWest || buildingWest;
    return {
      north: north,
      east: east,
      south: south,
      west: west,
      mask: (north ? 1 : 0) | (east ? 2 : 0) | (south ? 4 : 0) | (west ? 8 : 0),
      road: {
        north: roadNorth,
        east: roadEast,
        south: roadSouth,
        west: roadWest,
        mask: (roadNorth ? 1 : 0)
          | (roadEast ? 2 : 0)
          | (roadSouth ? 4 : 0)
          | (roadWest ? 8 : 0)
      },
      building: {
        north: buildingNorth,
        east: buildingEast,
        south: buildingSouth,
        west: buildingWest,
        mask: (buildingNorth ? 1 : 0)
          | (buildingEast ? 2 : 0)
          | (buildingSouth ? 4 : 0)
          | (buildingWest ? 8 : 0)
      },
      mergedBuilding: {
        north: mergedBuildingNorth,
        east: mergedBuildingEast,
        south: mergedBuildingSouth,
        west: mergedBuildingWest,
        mask: (mergedBuildingNorth ? 1 : 0)
          | (mergedBuildingEast ? 2 : 0)
          | (mergedBuildingSouth ? 4 : 0)
          | (mergedBuildingWest ? 8 : 0)
      }
    };
  }

  function evaluerConnexionsLayout(layout, terrain, blockedEdges) {
    const terrainNormalise = normaliserTerrain(terrain);
    const blockedTransitionKeys = (Array.isArray(blockedEdges) ? blockedEdges : []).map(function(edge) {
      if (!edge || (edge.orientation !== "vertical" && edge.orientation !== "horizontal")) return null;
      const first = edge.orientation === "vertical"
        ? {x: Number(edge.x) - 1, y: Number(edge.y)}
        : {x: Number(edge.x), y: Number(edge.y) - 1};
      const second = edge.orientation === "vertical"
        ? {x: Number(edge.x), y: Number(edge.y)}
        : {x: Number(edge.x), y: Number(edge.y)};
      if (!celluleDansGrille(first.x, first.y) || !celluleDansGrille(second.x, second.y)) return null;
      return campConnectivity.cleTransitionCellules(first, second);
    }).filter(Boolean);
    return campConnectivity.evaluerConnexions({
      gridWidth: GRID_WIDTH,
      gridHeight: GRID_HEIGHT,
      layout: Array.isArray(layout) ? layout : [],
      itemTypes: ITEM_TYPES,
      walkableCellKeys: terrainNormalise.clearedCells,
      originCells: CONNECTION_ORIGIN_CELLS,
      blockedTransitionKeys: blockedTransitionKeys
    });
  }

  function accesExterieurDisponible(evaluation) {
    const atteignables = new Set(
      evaluation && Array.isArray(evaluation.reachableCellKeys)
        ? evaluation.reachableCellKeys
        : []
    );
    return CONNECTION_ORIGIN_CELLS.some(function(cellule) {
      return atteignables.has(cleCellule(cellule.x, cellule.y + 1));
    });
  }

  function cellulesLigne(x0, y0, x1, y1) {
    let debutX = entier(x0);
    let debutY = entier(y0);
    const finX = entier(x1);
    const finY = entier(y1);
    if (![debutX, debutY, finX, finY].every(Number.isFinite)) return [];
    const cellules = [];
    const deltaX = Math.abs(finX - debutX);
    const pasX = debutX < finX ? 1 : -1;
    const deltaY = -Math.abs(finY - debutY);
    const pasY = debutY < finY ? 1 : -1;
    let erreur = deltaX + deltaY;

    while (true) {
      const precedente = cellules[cellules.length - 1];
      if (
        precedente
        && precedente.x !== debutX
        && precedente.y !== debutY
      ) {
        cellules.push({ x: debutX, y: precedente.y });
      }
      cellules.push({ x: debutX, y: debutY });
      if (debutX === finX && debutY === finY) break;
      const doubleErreur = 2 * erreur;
      if (doubleErreur >= deltaY) {
        erreur += deltaY;
        debutX += pasX;
      }
      if (doubleErreur <= deltaX) {
        erreur += deltaX;
        debutY += pasY;
      }
    }
    return cellules;
  }

  function aretesLigne(debut, fin) {
    if (!debut || !fin) return [];
    const aretes = [];
    if (debut.orientation === "vertical" && debut.x === fin.x) {
      const pas = debut.y <= fin.y ? 1 : -1;
      for (let y = debut.y; y !== fin.y + pas; y += pas) {
        aretes.push({ x: debut.x, y: y, orientation: "vertical" });
      }
      return aretes;
    }
    if (debut.orientation === "horizontal" && debut.y === fin.y) {
      const pas = debut.x <= fin.x ? 1 : -1;
      for (let x = debut.x; x !== fin.x + pas; x += pas) {
        aretes.push({ x: x, y: debut.y, orientation: "horizontal" });
      }
      return aretes;
    }
    const sommets = function(arete) {
      return arete.orientation === "vertical"
        ? [{ x: arete.x, y: arete.y }, { x: arete.x, y: arete.y + 1 }]
        : [{ x: arete.x, y: arete.y }, { x: arete.x + 1, y: arete.y }];
    };
    let raccord = null;
    sommets(debut).forEach(function(sortie) {
      sommets(fin).forEach(function(entree) {
        const distance = Math.abs(entree.x - sortie.x) + Math.abs(entree.y - sortie.y);
        if (!raccord || distance < raccord.distance) {
          raccord = { sortie: sortie, entree: entree, distance: distance };
        }
      });
    });
    aretes.push(debut);
    let x = raccord.sortie.x;
    let y = raccord.sortie.y;
    const ajouterHorizontalement = function() {
      while (x !== raccord.entree.x) {
        const suivant = x + (raccord.entree.x > x ? 1 : -1);
        aretes.push({
          x: Math.min(x, suivant),
          y: y,
          orientation: "horizontal"
        });
        x = suivant;
      }
    };
    const ajouterVerticalement = function() {
      while (y !== raccord.entree.y) {
        const suivant = y + (raccord.entree.y > y ? 1 : -1);
        aretes.push({
          x: x,
          y: Math.min(y, suivant),
          orientation: "vertical"
        });
        y = suivant;
      }
    };
    if (debut.orientation === "horizontal") {
      ajouterHorizontalement();
      ajouterVerticalement();
    } else {
      ajouterVerticalement();
      ajouterHorizontalement();
    }
    aretes.push(fin);
    const uniques = new Map();
    aretes.forEach(function(arete) {
      uniques.set(arete.orientation + ":" + arete.x + ":" + arete.y, arete);
    });
    return Array.from(uniques.values());
  }

  CatInc.camp = Object.freeze({
    ACTIVE_TEMPLATE_ID: CAMP_TEMPLATE_MANIFEST.activeTemplateId,
    GRID_WIDTH: GRID_WIDTH,
    GRID_HEIGHT: GRID_HEIGHT,
    HOUSE_DECOR_HEIGHT: HOUSE_DECOR_HEIGHT,
    TERRAIN_CELL_COUNT: TERRAIN_CELL_COUNT,
    DEFAULT_TERRAIN_TYPE_ID: DEFAULT_TERRAIN_TYPE_ID,
    TERRAIN_TYPES: TERRAIN_TYPES,
    ITEM_TYPES: ITEM_TYPES,
    FENCE_TYPES: FENCE_TYPES,
    STICKER_CATALOG: STICKER_CATALOG,
    normaliserStickerSlot: normaliserStickerSlot,
    normaliserStickerSelection: normaliserStickerSelection,
    resoudreAncrageSticker: resoudreAncrageSticker,
    stickerVisualForSelection: stickerVisualForSelection,
    stickerChoicesForType: stickerChoicesForType,
    stickerFocusControlKey: stickerFocusControlKey,
    runtimeVisualForTier: runtimeVisualForTier,
    CONNECTION_ORIGIN_CELLS: CONNECTION_ORIGIN_CELLS,
    INITIAL_BUILDABLE_RECT: INITIAL_BUILDABLE_RECT,
    INITIAL_CLEARED_CELLS: INITIAL_CLEARED_CELLS,
    HOME_OBSTACLE_BLUEPRINT: HOME_OBSTACLE_BLUEPRINT,
    TERRITORY_ZONES: TERRITORY_ZONES,
    OBSTACLE_TYPES: OBSTACLE_TYPES,
    OBSTACLE_LAYOUT: OBSTACLE_LAYOUT,
    DEMOLITION_BASE_DURATION_SECONDS: DEMOLITION_BASE_DURATION_SECONDS,
    DEFAULT_TERRAIN_TYPE_ID: DEFAULT_TERRAIN_TYPE_ID,
    TERRAIN_TYPES: TERRAIN_TYPES,
    normaliserRotation: normaliserRotation,
    celluleDansGrille: celluleDansGrille,
    cleCellule: cleCellule,
    cleTransitionCellules: campConnectivity.cleTransitionCellules,
    terrainTypeIdPourCellule: terrainTypeIdPourCellule,
    terrainVisuelPourType: terrainVisuelPourType,
    terrainVisuelPourCellule: terrainVisuelPourCellule,
    remplacerTerrainCellule: remplacerTerrainCellule,
    zoneTerrainPourCellule: zoneTerrainPourCellule,
    cellulesRectangle: cellulesRectangle,
    aretesLigne: aretesLigne,
    creerTerrainInitial: creerTerrainInitial,
    normaliserTerrain: normaliserTerrain,
    estZoneConquise: estZoneConquise,
    estCelluleConstructible: estCelluleConstructible,
    peutDebroussailler: peutDebroussailler,
    debroussaillerTerrain: debroussaillerTerrain,
    peutConquerirZone: peutConquerirZone,
    conquerirZoneTerrain: conquerirZoneTerrain,
    obstacleCellule: obstacleCellule,
    obstaclesTerrain: obstaclesTerrain,
    dureeDemolitionObstacle: dureeDemolitionObstacle,
    adapterTerrainAuLayout: adapterTerrainAuLayout,
    dimensionsType: dimensionsType,
    resoudreAccesType: campConnectivity.resoudreAccesType,
    portsItem: campConnectivity.portsItem,
    cellulesOccupeesItem: cellulesOccupeesItem,
    cellulesReserveesItem: cellulesReserveesItem,
    rectangleItem: rectangleItem,
    rectanglesSeChevauchent: rectanglesSeChevauchent,
    testerPlacement: testerPlacement,
    trouverPlacementFonctionnel: trouverPlacementFonctionnel,
    normaliserLayout: normaliserLayout,
    diagnostiquerPlacementsLayout: diagnostiquerPlacementsLayout,
    evaluerConnexionsLayout: evaluerConnexionsLayout,
    accesExterieurDisponible: accesExterieurDisponible,
    raccordsRouteItem: raccordsRouteItem,
    creerContexteRenduRoutes: creerContexteRenduRoutes,
    connexionsRoute: connexionsRoute,
    cellulesLigne: cellulesLigne
  });
})(typeof window !== "undefined" ? window : globalThis);
