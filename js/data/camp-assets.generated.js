(function(root) {
  "use strict";
  const CatInc = root.CatInc = root.CatInc || {};
  CatInc.data = CatInc.data || {};
  function deepFreeze(value) {
    if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
    Object.keys(value).forEach(function(key) { deepFreeze(value[key]); });
    return Object.freeze(value);
  }
  CatInc.data.campAssets = deepFreeze({
  "schemaVersion": 1,
  "stickers": {
    "schemaVersion": 1,
    "colors": [
      {
        "id": "kraft",
        "name": "Kraft",
        "hex": "#C48A57"
      },
      {
        "id": "sky-blue",
        "name": "Sky blue",
        "hex": "#6D9CC8"
      },
      {
        "id": "rose",
        "name": "Rose",
        "hex": "#C96B82"
      },
      {
        "id": "cream",
        "name": "Cream",
        "hex": "#F1D58C"
      }
    ],
    "items": [
      {
        "id": "storage-stacked-boxes",
        "name": "Stacked boxes",
        "category": "storage",
        "runtimePath": "img/Buildings/Camp Runtime/Stickers/storage-stacked-boxes.png",
        "colorIds": [
          "kraft",
          "sky-blue",
          "cream"
        ],
        "defaultColorId": "kraft"
      },
      {
        "id": "general-heart",
        "name": "Heart",
        "category": "general",
        "runtimePath": "img/Buildings/Camp Runtime/Stickers/general-heart.png",
        "colorIds": [
          "rose",
          "cream",
          "sky-blue"
        ],
        "defaultColorId": "rose"
      },
      {
        "id": "jobs-briefcase-paw",
        "name": "Briefcase Paw",
        "category": "jobs",
        "runtimePath": "img/Buildings/Camp Runtime/Stickers/jobs-briefcase-paw.png",
        "colorIds": [
          "kraft",
          "sky-blue",
          "cream"
        ],
        "defaultColorId": "sky-blue"
      }
    ]
  },
  "assets": {
    "basicTrail": {
      "assetId": "basic-trail",
      "name": "Basic Trail",
      "category": "path",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 1,
          "revisions": {
            "1": {
              "name": "Basic Trail",
              "tier": 1,
              "revision": 1,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Maps/Camp Runtime/Paths/Basic Trail_Camp_TopDown_Watercolor_Game_v1.png",
                "right": "img/Maps/Camp Runtime/Paths/Basic Trail_Camp_TopDown_Watercolor_Game_v1.png",
                "up": "img/Maps/Camp Runtime/Paths/Basic Trail_Camp_TopDown_Watercolor_Game_v1.png",
                "left": "img/Maps/Camp Runtime/Paths/Basic Trail_Camp_TopDown_Watercolor_Game_v1.png"
              },
              "pathProfile": "organic",
              "buildingJoin": {
                "width": 0.32,
                "maxWidth": 0.8,
                "length": 0.34,
                "multiCellLength": 0.68,
                "textureScaleCells": 1.394,
                "merged": {
                  "outerInset": 0.09,
                  "innerWidth": 0.62,
                  "length": 0.8
                }
              }
            }
          }
        }
      }
    },
    "cardboardBox": {
      "assetId": "cardboard-box",
      "name": "Cardboard Box",
      "category": "house",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 13,
          "revisions": {
            "13": {
              "name": "Cardboard Box",
              "tier": 1,
              "revision": 13,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/cardboard-box/tier-1/revision-13/down.webp",
                "right": "img/Buildings/Camp Runtime/cardboard-box/tier-1/revision-13/right.webp",
                "up": "img/Buildings/Camp Runtime/cardboard-box/tier-1/revision-13/up.webp",
                "left": "img/Buildings/Camp Runtime/cardboard-box/tier-1/revision-13/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/cardboard-box/tier-1/revision-13/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/cardboard-box/tier-1/revision-13/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/cardboard-box/tier-1/revision-13/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/cardboard-box/tier-1/revision-13/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              },
              "stickerSlot": {
                "id": "front-surface",
                "enabled": false,
                "mode": "pitched-roof",
                "category": "general",
                "anchors": {
                  "down": {
                    "auto": "right",
                    "left": {
                      "x": 0.5,
                      "y": 0.2756,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.569245,
                          "y": 0.293262
                        },
                        {
                          "x": 0.430755,
                          "y": 0.293262
                        },
                        {
                          "x": 0.432854,
                          "y": 0.258494
                        },
                        {
                          "x": 0.567146,
                          "y": 0.258494
                        }
                      ],
                      "visible": true
                    },
                    "right": {
                      "x": 0.65,
                      "y": 0.52,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.5778,
                          "y": 0.449096
                        },
                        {
                          "x": 0.721431,
                          "y": 0.449096
                        },
                        {
                          "x": 0.722571,
                          "y": 0.591269
                        },
                        {
                          "x": 0.578201,
                          "y": 0.591269
                        }
                      ],
                      "visible": true
                    }
                  },
                  "right": {
                    "auto": "right",
                    "left": {
                      "x": 0.322,
                      "y": 0.4042,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.382283,
                          "y": 0.328045
                        },
                        {
                          "x": 0.379713,
                          "y": 0.432183
                        },
                        {
                          "x": 0.261259,
                          "y": 0.480982
                        },
                        {
                          "x": 0.266293,
                          "y": 0.377177
                        }
                      ],
                      "visible": true
                    },
                    "right": {
                      "x": 0.6579,
                      "y": 0.2913,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.60102,
                          "y": 0.316726
                        },
                        {
                          "x": 0.598903,
                          "y": 0.217016
                        },
                        {
                          "x": 0.712926,
                          "y": 0.266638
                        },
                        {
                          "x": 0.717423,
                          "y": 0.366089
                        }
                      ],
                      "visible": true
                    }
                  },
                  "up": {
                    "auto": "left",
                    "left": {
                      "x": 0.5,
                      "y": 0.54,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.428185,
                          "y": 0.469045
                        },
                        {
                          "x": 0.571815,
                          "y": 0.469045
                        },
                        {
                          "x": 0.572185,
                          "y": 0.61132
                        },
                        {
                          "x": 0.427815,
                          "y": 0.61132
                        }
                      ],
                      "visible": true
                    },
                    "right": {
                      "x": 0.3572,
                      "y": 0.2805,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.424598,
                          "y": 0.298341
                        },
                        {
                          "x": 0.285393,
                          "y": 0.298341
                        },
                        {
                          "x": 0.291933,
                          "y": 0.263245
                        },
                        {
                          "x": 0.426895,
                          "y": 0.263245
                        }
                      ],
                      "visible": true
                    }
                  },
                  "left": {
                    "auto": "left",
                    "left": {
                      "x": 0.678,
                      "y": 0.4042,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.620287,
                          "y": 0.432183
                        },
                        {
                          "x": 0.617717,
                          "y": 0.328045
                        },
                        {
                          "x": 0.733707,
                          "y": 0.377177
                        },
                        {
                          "x": 0.738741,
                          "y": 0.480982
                        }
                      ],
                      "visible": true
                    },
                    "right": {
                      "x": 0.3348,
                      "y": 0.5082,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.396583,
                          "y": 0.429676
                        },
                        {
                          "x": 0.394266,
                          "y": 0.538803
                        },
                        {
                          "x": 0.272571,
                          "y": 0.587392
                        },
                        {
                          "x": 0.277486,
                          "y": 0.47868
                        }
                      ],
                      "visible": true
                    }
                  }
                },
                "anchorReview": true,
                "required": false,
                "baseSticker": false,
                "defaultScale": 1.31,
                "defaultAnchorChoice": "auto",
                "defaultStickerId": "general-heart",
                "defaultColorId": "rose"
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        },
        "2": {
          "liveRevision": 11,
          "revisions": {
            "11": {
              "name": "Cardboard Box",
              "tier": 2,
              "revision": 11,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/cardboard-box/tier-2/revision-11/down.webp",
                "right": "img/Buildings/Camp Runtime/cardboard-box/tier-2/revision-11/right.webp",
                "up": "img/Buildings/Camp Runtime/cardboard-box/tier-2/revision-11/up.webp",
                "left": "img/Buildings/Camp Runtime/cardboard-box/tier-2/revision-11/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/cardboard-box/tier-2/revision-11/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/cardboard-box/tier-2/revision-11/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/cardboard-box/tier-2/revision-11/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/cardboard-box/tier-2/revision-11/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              },
              "stickerSlot": {
                "id": "front-surface",
                "enabled": true,
                "mode": "surface",
                "category": "general",
                "anchors": {
                  "down": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.64,
                      "y": 0.52,
                      "quad": [
                        {
                          "x": 0.567826,
                          "y": 0.449096
                        },
                        {
                          "x": 0.711457,
                          "y": 0.449096
                        },
                        {
                          "x": 0.712546,
                          "y": 0.591269
                        },
                        {
                          "x": 0.568175,
                          "y": 0.591269
                        }
                      ],
                      "visible": true
                    }
                  },
                  "right": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.6582,
                      "y": 0.2982,
                      "quad": [
                        {
                          "x": 0.60117,
                          "y": 0.323809
                        },
                        {
                          "x": 0.599047,
                          "y": 0.223805
                        },
                        {
                          "x": 0.713232,
                          "y": 0.273411
                        },
                        {
                          "x": 0.717742,
                          "y": 0.373152
                        }
                      ],
                      "visible": true
                    }
                  },
                  "up": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.3668,
                      "y": 0.2805,
                      "quad": [
                        {
                          "x": 0.434264,
                          "y": 0.298341
                        },
                        {
                          "x": 0.29506,
                          "y": 0.298341
                        },
                        {
                          "x": 0.301305,
                          "y": 0.263245
                        },
                        {
                          "x": 0.436268,
                          "y": 0.263245
                        }
                      ],
                      "visible": true
                    }
                  },
                  "left": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.3351,
                      "y": 0.5007,
                      "quad": [
                        {
                          "x": 0.39674,
                          "y": 0.422275
                        },
                        {
                          "x": 0.39443,
                          "y": 0.531067
                        },
                        {
                          "x": 0.272919,
                          "y": 0.579688
                        },
                        {
                          "x": 0.27782,
                          "y": 0.471304
                        }
                      ],
                      "visible": true
                    }
                  }
                },
                "anchorReview": true,
                "required": false,
                "baseSticker": false,
                "defaultScale": 1.16,
                "defaultAnchorChoice": "auto",
                "defaultStickerId": "general-heart",
                "defaultColorId": "rose"
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        },
        "3": {
          "liveRevision": 7,
          "revisions": {
            "7": {
              "name": "Cardboard Box",
              "tier": 3,
              "revision": 7,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/cardboard-box/tier-3/revision-7/down.webp",
                "right": "img/Buildings/Camp Runtime/cardboard-box/tier-3/revision-7/right.webp",
                "up": "img/Buildings/Camp Runtime/cardboard-box/tier-3/revision-7/up.webp",
                "left": "img/Buildings/Camp Runtime/cardboard-box/tier-3/revision-7/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/cardboard-box/tier-3/revision-7/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/cardboard-box/tier-3/revision-7/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/cardboard-box/tier-3/revision-7/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/cardboard-box/tier-3/revision-7/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              },
              "stickerSlot": {
                "id": "front-surface",
                "enabled": true,
                "mode": "surface",
                "category": "general",
                "anchors": {
                  "down": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.64,
                      "y": 0.52,
                      "quad": [
                        {
                          "x": 0.567826,
                          "y": 0.449096
                        },
                        {
                          "x": 0.711457,
                          "y": 0.449096
                        },
                        {
                          "x": 0.712546,
                          "y": 0.591269
                        },
                        {
                          "x": 0.568175,
                          "y": 0.591269
                        }
                      ],
                      "visible": true
                    }
                  },
                  "right": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.6582,
                      "y": 0.2982,
                      "quad": [
                        {
                          "x": 0.60117,
                          "y": 0.323809
                        },
                        {
                          "x": 0.599047,
                          "y": 0.223805
                        },
                        {
                          "x": 0.713232,
                          "y": 0.273411
                        },
                        {
                          "x": 0.717742,
                          "y": 0.373152
                        }
                      ],
                      "visible": true
                    }
                  },
                  "up": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.3668,
                      "y": 0.2805,
                      "quad": [
                        {
                          "x": 0.434264,
                          "y": 0.298341
                        },
                        {
                          "x": 0.29506,
                          "y": 0.298341
                        },
                        {
                          "x": 0.301305,
                          "y": 0.263245
                        },
                        {
                          "x": 0.436268,
                          "y": 0.263245
                        }
                      ],
                      "visible": true
                    }
                  },
                  "left": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.3351,
                      "y": 0.5007,
                      "quad": [
                        {
                          "x": 0.39674,
                          "y": 0.422275
                        },
                        {
                          "x": 0.39443,
                          "y": 0.531067
                        },
                        {
                          "x": 0.272919,
                          "y": 0.579688
                        },
                        {
                          "x": 0.27782,
                          "y": 0.471304
                        }
                      ],
                      "visible": true
                    }
                  }
                },
                "anchorReview": true,
                "required": false,
                "baseSticker": false,
                "defaultScale": 1.16,
                "defaultAnchorChoice": "auto",
                "defaultStickerId": "general-heart",
                "defaultColorId": "rose"
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        }
      }
    },
    "cardboardLitterbox": {
      "assetId": "cardboard-litterbox",
      "name": "Cardboard Litterbox",
      "category": "decoration",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 6,
          "revisions": {
            "6": {
              "name": "Cardboard Litterbox",
              "tier": 1,
              "revision": 6,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/cardboard-litterbox/tier-1/revision-6/down.webp",
                "right": "img/Buildings/Camp Runtime/cardboard-litterbox/tier-1/revision-6/right.webp",
                "up": "img/Buildings/Camp Runtime/cardboard-litterbox/tier-1/revision-6/up.webp",
                "left": "img/Buildings/Camp Runtime/cardboard-litterbox/tier-1/revision-6/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/cardboard-litterbox/tier-1/revision-6/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/cardboard-litterbox/tier-1/revision-6/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/cardboard-litterbox/tier-1/revision-6/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/cardboard-litterbox/tier-1/revision-6/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              }
            }
          }
        }
      }
    },
    "catStatueV2": {
      "assetId": "cat-statue-v2",
      "name": "Cat Statue",
      "category": "decoration",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 6,
          "revisions": {
            "6": {
              "name": "Cat Statue",
              "tier": 1,
              "revision": 6,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/cat-statue-v2/tier-1/revision-6/down.webp",
                "right": "img/Buildings/Camp Runtime/cat-statue-v2/tier-1/revision-6/right.webp",
                "up": "img/Buildings/Camp Runtime/cat-statue-v2/tier-1/revision-6/up.webp",
                "left": "img/Buildings/Camp Runtime/cat-statue-v2/tier-1/revision-6/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/cat-statue-v2/tier-1/revision-6/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/cat-statue-v2/tier-1/revision-6/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/cat-statue-v2/tier-1/revision-6/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/cat-statue-v2/tier-1/revision-6/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              }
            }
          }
        }
      }
    },
    "catchen": {
      "assetId": "catchen",
      "name": "Catchen",
      "category": "production-building",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 8,
          "revisions": {
            "8": {
              "name": "Catchen",
              "tier": 1,
              "revision": 8,
              "status": "live",
              "width": 2,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/catchen/tier-1/revision-8/down.webp",
                "right": "img/Buildings/Camp Runtime/catchen/tier-1/revision-8/right.webp",
                "up": "img/Buildings/Camp Runtime/catchen/tier-1/revision-8/up.webp",
                "left": "img/Buildings/Camp Runtime/catchen/tier-1/revision-8/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/catchen/tier-1/revision-8/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/catchen/tier-1/revision-8/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/catchen/tier-1/revision-8/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/catchen/tier-1/revision-8/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 4.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 4.0
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "any-cell-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 1,
                        "side": "south"
                      },
                      {
                        "x": 1,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        },
        "2": {
          "liveRevision": 10,
          "revisions": {
            "10": {
              "name": "Catchen",
              "tier": 2,
              "revision": 10,
              "status": "live",
              "width": 2,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/catchen/tier-2/revision-10/down.webp",
                "right": "img/Buildings/Camp Runtime/catchen/tier-2/revision-10/right.webp",
                "up": "img/Buildings/Camp Runtime/catchen/tier-2/revision-10/up.webp",
                "left": "img/Buildings/Camp Runtime/catchen/tier-2/revision-10/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/catchen/tier-2/revision-10/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/catchen/tier-2/revision-10/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/catchen/tier-2/revision-10/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/catchen/tier-2/revision-10/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 4.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 4.0
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "any-cell-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 1,
                        "side": "south"
                      },
                      {
                        "x": 1,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        }
      }
    },
    "dirtPath": {
      "assetId": "dirt-path",
      "name": "Dirt Path",
      "category": "path",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 1,
          "revisions": {
            "1": {
              "name": "Dirt Path",
              "tier": 1,
              "revision": 1,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/dirt-path/tier-1/revision-1/down.webp",
                "right": "img/Buildings/Camp Runtime/dirt-path/tier-1/revision-1/down.webp",
                "up": "img/Buildings/Camp Runtime/dirt-path/tier-1/revision-1/down.webp",
                "left": "img/Buildings/Camp Runtime/dirt-path/tier-1/revision-1/down.webp"
              },
              "pathProfile": "organic",
              "buildingJoin": {
                "width": 0.32,
                "maxWidth": 0.8,
                "length": 0.34,
                "multiCellLength": 0.68,
                "textureScaleCells": 1.394,
                "merged": {
                  "outerInset": 0.09,
                  "innerWidth": 0.62,
                  "length": 0.8
                }
              }
            }
          }
        }
      }
    },
    "junkFlowerBush": {
      "assetId": "junk-flower-bush",
      "name": "Flowering Bush",
      "category": "junk",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 3,
          "revisions": {
            "3": {
              "name": "Flowering Bush",
              "tier": 1,
              "revision": 3,
              "status": "live",
              "width": 2,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/junk-flower-bush/tier-1/revision-3/down.webp",
                "right": "img/Buildings/Camp Runtime/junk-flower-bush/tier-1/revision-3/down.webp",
                "up": "img/Buildings/Camp Runtime/junk-flower-bush/tier-1/revision-3/down.webp",
                "left": "img/Buildings/Camp Runtime/junk-flower-bush/tier-1/revision-3/down.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/junk-flower-bush/tier-1/revision-3/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/junk-flower-bush/tier-1/revision-3/grounding-down.webp",
                "up": "img/Buildings/Camp Runtime/junk-flower-bush/tier-1/revision-3/grounding-down.webp",
                "left": "img/Buildings/Camp Runtime/junk-flower-bush/tier-1/revision-3/grounding-down.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                },
                "right": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                },
                "up": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                },
                "left": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                }
              },
              "animation": {
                "revision": 1,
                "status": "live",
                "baseRevision": 3,
                "familyId": "foliage-rustle",
                "mode": "overlay-apng",
                "frameCount": 8,
                "frameDurationMs": 120,
                "sprites": {
                  "down": "img/Buildings/Camp Runtime/junk-flower-bush/tier-1/animation-1/animation-down.webp",
                  "right": "img/Buildings/Camp Runtime/junk-flower-bush/tier-1/animation-1/animation-down.webp",
                  "up": "img/Buildings/Camp Runtime/junk-flower-bush/tier-1/animation-1/animation-down.webp",
                  "left": "img/Buildings/Camp Runtime/junk-flower-bush/tier-1/animation-1/animation-down.webp"
                },
                "composition": "replace-base",
                "registration": {
                  "down": {
                    "width": 512,
                    "height": 256,
                    "baseWidth": 512,
                    "baseHeight": 256,
                    "offsetX": 0,
                    "offsetY": 0
                  },
                  "right": {
                    "width": 512,
                    "height": 256,
                    "baseWidth": 512,
                    "baseHeight": 256,
                    "offsetX": 0,
                    "offsetY": 0
                  },
                  "up": {
                    "width": 512,
                    "height": 256,
                    "baseWidth": 512,
                    "baseHeight": 256,
                    "offsetX": 0,
                    "offsetY": 0
                  },
                  "left": {
                    "width": 512,
                    "height": 256,
                    "baseWidth": 512,
                    "baseHeight": 256,
                    "offsetX": 0,
                    "offsetY": 0
                  }
                }
              },
              "gameplay": {
                "clearDurationSeconds": 1800,
                "minCatLevel": 2,
                "requiredCats": 2
              }
            }
          }
        }
      }
    },
    "forge": {
      "assetId": "forge",
      "name": "Forge",
      "category": "production-building",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 3,
          "revisions": {
            "3": {
              "name": "Forge",
              "tier": 1,
              "revision": 3,
              "status": "live",
              "width": 2,
              "height": 2,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/forge/tier-1/revision-3/down.webp",
                "right": "img/Buildings/Camp Runtime/forge/tier-1/revision-3/right.webp",
                "up": "img/Buildings/Camp Runtime/forge/tier-1/revision-3/up.webp",
                "left": "img/Buildings/Camp Runtime/forge/tier-1/revision-3/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/forge/tier-1/revision-3/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/forge/tier-1/revision-3/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/forge/tier-1/revision-3/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/forge/tier-1/revision-3/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "work-area",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 1,
                        "y": 2,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        }
      }
    },
    "foundry": {
      "assetId": "foundry",
      "name": "Foundry",
      "category": "production-building",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 3,
          "revisions": {
            "3": {
              "name": "Foundry",
              "tier": 1,
              "revision": 3,
              "status": "live",
              "width": 2,
              "height": 2,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/foundry/tier-1/revision-3/down.webp",
                "right": "img/Buildings/Camp Runtime/foundry/tier-1/revision-3/right.webp",
                "up": "img/Buildings/Camp Runtime/foundry/tier-1/revision-3/up.webp",
                "left": "img/Buildings/Camp Runtime/foundry/tier-1/revision-3/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/foundry/tier-1/revision-3/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/foundry/tier-1/revision-3/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/foundry/tier-1/revision-3/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/foundry/tier-1/revision-3/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "work-area",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 2,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        }
      }
    },
    "junkGreenBush": {
      "assetId": "junk-green-bush",
      "name": "Green Bush",
      "category": "junk",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 5,
          "revisions": {
            "5": {
              "name": "Green Bush",
              "tier": 1,
              "revision": 5,
              "status": "live",
              "width": 2,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/junk-green-bush/tier-1/revision-5/down.webp",
                "right": "img/Buildings/Camp Runtime/junk-green-bush/tier-1/revision-5/down.webp",
                "up": "img/Buildings/Camp Runtime/junk-green-bush/tier-1/revision-5/down.webp",
                "left": "img/Buildings/Camp Runtime/junk-green-bush/tier-1/revision-5/down.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/junk-green-bush/tier-1/revision-5/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/junk-green-bush/tier-1/revision-5/grounding-down.webp",
                "up": "img/Buildings/Camp Runtime/junk-green-bush/tier-1/revision-5/grounding-down.webp",
                "left": "img/Buildings/Camp Runtime/junk-green-bush/tier-1/revision-5/grounding-down.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                },
                "right": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                },
                "up": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                },
                "left": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                }
              },
              "gameplay": {
                "clearDurationSeconds": 1200,
                "minCatLevel": 0,
                "requiredCats": 2
              }
            }
          }
        }
      }
    },
    "greyPavedFloor": {
      "assetId": "grey-paved-floor",
      "name": "Grey Paved Floor",
      "category": "path",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 8,
          "revisions": {
            "8": {
              "name": "Grey Paved Floor",
              "tier": 1,
              "revision": 8,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/down.webp",
                "right": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/down.webp",
                "up": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/down.webp",
                "left": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/down.webp"
              },
              "pathProfile": "constructed",
              "constructedAtlas": {
                "schemaVersion": 1,
                "authority": "constructed-topology-atlas-v1",
                "tilePixels": 256,
                "roles": {
                  "isolated-none": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/down.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/isolated-none-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/isolated-none-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/isolated-none-v4.webp"
                  ],
                  "end-north": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-north-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-north-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-north-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-north-v4.webp"
                  ],
                  "end-east": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-east-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-east-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-east-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-east-v4.webp"
                  ],
                  "end-south": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-south-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-south-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-south-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-south-v4.webp"
                  ],
                  "end-west": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-west-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-west-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-west-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/end-west-v4.webp"
                  ],
                  "straight-vertical": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/straight-vertical-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/straight-vertical-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/straight-vertical-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/straight-vertical-v4.webp"
                  ],
                  "straight-horizontal": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/straight-horizontal-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/straight-horizontal-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/straight-horizontal-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/straight-horizontal-v4.webp"
                  ],
                  "corner-north-east": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-north-east-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-north-east-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-north-east-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-north-east-v4.webp"
                  ],
                  "corner-east-south": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-east-south-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-east-south-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-east-south-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-east-south-v4.webp"
                  ],
                  "corner-south-west": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-south-west-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-south-west-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-south-west-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-south-west-v4.webp"
                  ],
                  "corner-north-west": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-north-west-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-north-west-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-north-west-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/corner-north-west-v4.webp"
                  ],
                  "tee-missing-north": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-north-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-north-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-north-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-north-v4.webp"
                  ],
                  "tee-missing-east": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-east-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-east-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-east-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-east-v4.webp"
                  ],
                  "tee-missing-south": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-south-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-south-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-south-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-south-v4.webp"
                  ],
                  "tee-missing-west": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-west-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-west-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-west-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/tee-missing-west-v4.webp"
                  ],
                  "cross-none": [
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/cross-none-v1.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/cross-none-v2.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/cross-none-v3.webp",
                    "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/cross-none-v4.webp"
                  ]
                },
                "buildingJoin": {
                  "single": {
                    "north": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/building-merged-east.webp",
                    "east": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/building-merged-east.webp",
                    "south": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/building-merged-east.webp",
                    "west": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/building-merged-east.webp"
                  },
                  "merged": {
                    "north": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/building-merged-east.webp",
                    "east": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/building-merged-east.webp",
                    "south": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/building-merged-east.webp",
                    "west": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/building-merged-east.webp"
                  }
                },
                "reviewSheet": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/atlas-review-sheet.webp",
                "sharedEdgeProof": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/shared-edge-proof.json",
                "manifest": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/atlas-manifest.json",
                "provenance": {
                  "profile": "constructed",
                  "producer": "constructed-atlas-raster",
                  "mode": "whole-paver-edge-matched-bitmask",
                  "sourceRevision": 3,
                  "sourceAttempt": "20260919-211043-grey-paved-floor-t1-r3-f4b78ef2",
                  "imageGenerationCalls": 0,
                  "blenderUsed": false
                },
                "cornerFills": {
                  "north-west": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/solid-north-west.webp",
                  "north-east": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/solid-north-east.webp",
                  "south-east": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/solid-south-east.webp",
                  "south-west": "img/Buildings/Camp Runtime/grey-paved-floor/tier-1/revision-8/solid-south-west.webp"
                }
              },
              "buildingJoin": {
                "width": 0.32,
                "maxWidth": 0.84,
                "length": 0.42,
                "multiCellLength": 0.68,
                "textureScaleCells": 1.0,
                "merged": {
                  "outerInset": 0.09,
                  "innerWidth": 0.84,
                  "length": 0.8
                }
              }
            }
          }
        }
      }
    },
    "jobCenter": {
      "assetId": "job-center",
      "name": "Job Center",
      "category": "building",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 10,
          "revisions": {
            "10": {
              "name": "Job Center",
              "tier": 1,
              "revision": 10,
              "status": "live",
              "width": 2,
              "height": 2,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/job-center/tier-1/revision-10/down.webp",
                "right": "img/Buildings/Camp Runtime/job-center/tier-1/revision-10/right.webp",
                "up": "img/Buildings/Camp Runtime/job-center/tier-1/revision-10/up.webp",
                "left": "img/Buildings/Camp Runtime/job-center/tier-1/revision-10/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/job-center/tier-1/revision-10/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/job-center/tier-1/revision-10/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/job-center/tier-1/revision-10/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/job-center/tier-1/revision-10/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                }
              },
              "stickerSlot": {
                "id": "jobs-emblem",
                "enabled": true,
                "mode": "pitched-roof",
                "category": "jobs",
                "anchors": {
                  "down": {
                    "auto": "right",
                    "left": {
                      "x": 0.5,
                      "y": 0.2336,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.56591,
                          "y": 0.188019
                        },
                        {
                          "x": 0.43409,
                          "y": 0.188019
                        },
                        {
                          "x": 0.435649,
                          "y": 0.278129
                        },
                        {
                          "x": 0.564351,
                          "y": 0.278129
                        }
                      ],
                      "visible": false
                    },
                    "right": {
                      "x": 0.73,
                      "y": 0.74,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.66012,
                          "y": 0.696318
                        },
                        {
                          "x": 0.806051,
                          "y": 0.696318
                        },
                        {
                          "x": 0.798054,
                          "y": 0.782541
                        },
                        {
                          "x": 0.655936,
                          "y": 0.782541
                        }
                      ],
                      "visible": true
                    }
                  },
                  "right": {
                    "auto": "left",
                    "left": {
                      "x": 0.1748,
                      "y": 0.4694,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.174156,
                          "y": 0.372751
                        },
                        {
                          "x": 0.167118,
                          "y": 0.477259
                        },
                        {
                          "x": 0.175472,
                          "y": 0.56557
                        },
                        {
                          "x": 0.182165,
                          "y": 0.461809
                        }
                      ],
                      "visible": false
                    },
                    "right": {
                      "x": 0.8137,
                      "y": 0.3184,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.820844,
                          "y": 0.322545
                        },
                        {
                          "x": 0.814281,
                          "y": 0.2246
                        },
                        {
                          "x": 0.806802,
                          "y": 0.314357
                        },
                        {
                          "x": 0.813054,
                          "y": 0.411752
                        }
                      ],
                      "visible": false
                    }
                  },
                  "up": {
                    "auto": "left",
                    "left": {
                      "x": 0.5,
                      "y": 0.73,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.427034,
                          "y": 0.686184
                        },
                        {
                          "x": 0.572966,
                          "y": 0.686184
                        },
                        {
                          "x": 0.571059,
                          "y": 0.772671
                        },
                        {
                          "x": 0.428941,
                          "y": 0.772671
                        }
                      ],
                      "visible": true
                    },
                    "right": {
                      "x": 0.2919,
                      "y": 0.244,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.35532,
                          "y": 0.198554
                        },
                        {
                          "x": 0.223461,
                          "y": 0.198554
                        },
                        {
                          "x": 0.230006,
                          "y": 0.28844
                        },
                        {
                          "x": 0.358745,
                          "y": 0.28844
                        }
                      ],
                      "visible": false
                    }
                  },
                  "left": {
                    "auto": "left",
                    "left": {
                      "x": 0.8252,
                      "y": 0.4694,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.832882,
                          "y": 0.477259
                        },
                        {
                          "x": 0.825844,
                          "y": 0.372751
                        },
                        {
                          "x": 0.817835,
                          "y": 0.461809
                        },
                        {
                          "x": 0.824528,
                          "y": 0.56557
                        }
                      ],
                      "visible": false
                    },
                    "right": {
                      "x": 0.1645,
                      "y": 0.6521,
                      "rotation": 0.0,
                      "quad": [
                        {
                          "x": 0.163746,
                          "y": 0.552505
                        },
                        {
                          "x": 0.156223,
                          "y": 0.664787
                        },
                        {
                          "x": 0.165152,
                          "y": 0.751315
                        },
                        {
                          "x": 0.172294,
                          "y": 0.640042
                        }
                      ],
                      "visible": false
                    }
                  }
                },
                "anchorReview": true,
                "required": false,
                "baseSticker": false,
                "defaultScale": 1.46,
                "defaultAnchorChoice": "auto",
                "defaultStickerId": "jobs-briefcase-paw",
                "defaultColorId": "kraft"
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "main-access",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 2,
                        "side": "south"
                      },
                      {
                        "x": 1,
                        "y": 2,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 2
                  }
                ]
              }
            }
          }
        },
        "2": {
          "liveRevision": 10,
          "revisions": {
            "10": {
              "name": "Job Center",
              "tier": 2,
              "revision": 10,
              "status": "live",
              "width": 2,
              "height": 2,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/job-center/tier-2/revision-10/down.webp",
                "right": "img/Buildings/Camp Runtime/job-center/tier-2/revision-10/right.webp",
                "up": "img/Buildings/Camp Runtime/job-center/tier-2/revision-10/up.webp",
                "left": "img/Buildings/Camp Runtime/job-center/tier-2/revision-10/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/job-center/tier-2/revision-10/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/job-center/tier-2/revision-10/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/job-center/tier-2/revision-10/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/job-center/tier-2/revision-10/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                }
              },
              "stickerSlot": {
                "id": "jobs-emblem",
                "enabled": true,
                "mode": "pitched-roof",
                "category": "jobs",
                "anchors": {
                  "down": {
                    "auto": "right",
                    "left": {
                      "x": 0.6011,
                      "y": 0.0803,
                      "rotation": -85.0,
                      "quad": [
                        {
                          "x": 0.516849,
                          "y": 0.106731
                        },
                        {
                          "x": 0.673513,
                          "y": 0.171398
                        },
                        {
                          "x": 0.682125,
                          "y": 0.054806
                        },
                        {
                          "x": 0.529884,
                          "y": -0.009397
                        }
                      ],
                      "visible": true
                    },
                    "right": {
                      "x": 0.62,
                      "y": 0.48,
                      "rotation": 85.0,
                      "quad": [
                        {
                          "x": 0.692864,
                          "y": 0.427285
                        },
                        {
                          "x": 0.527833,
                          "y": 0.386504
                        },
                        {
                          "x": 0.54377,
                          "y": 0.53515
                        },
                        {
                          "x": 0.713109,
                          "y": 0.574451
                        }
                      ],
                      "visible": true
                    }
                  },
                  "right": {
                    "auto": "right",
                    "left": {
                      "x": 0.2314,
                      "y": 0.1959,
                      "rotation": -85.0,
                      "quad": [
                        {
                          "x": 0.308088,
                          "y": 0.229896
                        },
                        {
                          "x": 0.330606,
                          "y": 0.168529
                        },
                        {
                          "x": 0.157807,
                          "y": 0.163381
                        },
                        {
                          "x": 0.128558,
                          "y": 0.224334
                        }
                      ],
                      "visible": true
                    },
                    "right": {
                      "x": 0.7641,
                      "y": 0.1923,
                      "rotation": 85.0,
                      "quad": [
                        {
                          "x": 0.665028,
                          "y": 0.164944
                        },
                        {
                          "x": 0.687354,
                          "y": 0.226118
                        },
                        {
                          "x": 0.866748,
                          "y": 0.220573
                        },
                        {
                          "x": 0.8377,
                          "y": 0.159813
                        }
                      ],
                      "visible": true
                    }
                  },
                  "up": {
                    "auto": "left",
                    "left": {
                      "x": 0.39,
                      "y": 0.48,
                      "rotation": -85.0,
                      "quad": [
                        {
                          "x": 0.48212,
                          "y": 0.3865
                        },
                        {
                          "x": 0.316912,
                          "y": 0.427283
                        },
                        {
                          "x": 0.296938,
                          "y": 0.574455
                        },
                        {
                          "x": 0.466465,
                          "y": 0.535153
                        }
                      ],
                      "visible": true
                    },
                    "right": {
                      "x": 0.3896,
                      "y": 0.0862,
                      "rotation": 85.0,
                      "quad": [
                        {
                          "x": 0.316983,
                          "y": 0.177476
                        },
                        {
                          "x": 0.473737,
                          "y": 0.112796
                        },
                        {
                          "x": 0.460946,
                          "y": -0.003643
                        },
                        {
                          "x": 0.308619,
                          "y": 0.060574
                        }
                      ],
                      "visible": true
                    }
                  },
                  "left": {
                    "auto": "left",
                    "left": {
                      "x": 0.7775,
                      "y": 0.35,
                      "rotation": -85.0,
                      "quad": [
                        {
                          "x": 0.692942,
                          "y": 0.255098
                        },
                        {
                          "x": 0.67897,
                          "y": 0.430482
                        },
                        {
                          "x": 0.863085,
                          "y": 0.446008
                        },
                        {
                          "x": 0.875082,
                          "y": 0.27029
                        }
                      ],
                      "visible": true
                    },
                    "right": {
                      "x": 0.2263,
                      "y": 0.3606,
                      "rotation": 85.0,
                      "quad": [
                        {
                          "x": 0.325124,
                          "y": 0.441279
                        },
                        {
                          "x": 0.311077,
                          "y": 0.265403
                        },
                        {
                          "x": 0.128551,
                          "y": 0.280638
                        },
                        {
                          "x": 0.140614,
                          "y": 0.45685
                        }
                      ],
                      "visible": true
                    }
                  }
                },
                "anchorReview": true,
                "required": true,
                "baseSticker": true,
                "defaultScale": 1.19,
                "defaultAnchorChoice": "auto",
                "defaultStickerId": "jobs-briefcase-paw",
                "defaultColorId": "kraft"
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "main-access",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 2,
                        "side": "south"
                      },
                      {
                        "x": 1,
                        "y": 2,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 2
                  }
                ]
              }
            }
          }
        }
      }
    },
    "laboratory": {
      "assetId": "laboratory",
      "name": "Laboratory",
      "category": "building",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 1,
          "revisions": {
            "1": {
              "name": "Laboratory",
              "tier": 1,
              "revision": 1,
              "status": "live",
              "width": 3,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Laboratory_Final.png",
                "right": "img/Buildings/Laboratory_Final.png",
                "up": "img/Buildings/Laboratory_Final.png",
                "left": "img/Buildings/Laboratory_Final.png"
              },
              "stickerSlot": {
                "id": "jobs-emblem",
                "enabled": true,
                "mode": "surface",
                "category": "jobs",
                "anchors": {
                  "down": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.5,
                      "y": 0.38
                    }
                  },
                  "right": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.5,
                      "y": 0.38
                    }
                  },
                  "up": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.5,
                      "y": 0.38
                    }
                  },
                  "left": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.5,
                      "y": 0.38
                    }
                  }
                },
                "anchorReview": true,
                "required": true,
                "baseSticker": true,
                "defaultScale": 0.8,
                "defaultAnchorChoice": "auto",
                "defaultStickerId": "jobs-briefcase-paw",
                "defaultColorId": "sky-blue"
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "main-access",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 1,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        }
      }
    },
    "lanternOnPole": {
      "assetId": "lantern-on-pole",
      "name": "Lantern on pole",
      "category": "decoration",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 7,
          "revisions": {
            "7": {
              "name": "Lantern on pole",
              "tier": 1,
              "revision": 7,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/lantern-on-pole/tier-1/revision-7/down.webp",
                "right": "img/Buildings/Camp Runtime/lantern-on-pole/tier-1/revision-7/right.webp",
                "up": "img/Buildings/Camp Runtime/lantern-on-pole/tier-1/revision-7/up.webp",
                "left": "img/Buildings/Camp Runtime/lantern-on-pole/tier-1/revision-7/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/lantern-on-pole/tier-1/revision-7/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/lantern-on-pole/tier-1/revision-7/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/lantern-on-pole/tier-1/revision-7/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/lantern-on-pole/tier-1/revision-7/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              }
            }
          }
        }
      }
    },
    "marketStall": {
      "assetId": "market-stall",
      "name": "Market Stall",
      "category": "building",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 8,
          "revisions": {
            "8": {
              "name": "Market Stall",
              "tier": 1,
              "revision": 8,
              "status": "live",
              "width": 2,
              "height": 2,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/market-stall/tier-1/revision-8/down.webp",
                "right": "img/Buildings/Camp Runtime/market-stall/tier-1/revision-8/right.webp",
                "up": "img/Buildings/Camp Runtime/market-stall/tier-1/revision-8/up.webp",
                "left": "img/Buildings/Camp Runtime/market-stall/tier-1/revision-8/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/market-stall/tier-1/revision-8/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/market-stall/tier-1/revision-8/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/market-stall/tier-1/revision-8/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/market-stall/tier-1/revision-8/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 2,
                        "side": "south"
                      },
                      {
                        "x": 1,
                        "y": 2,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 2
                  }
                ]
              }
            }
          }
        }
      }
    },
    "nayaSInn": {
      "assetId": "naya-s-inn",
      "name": "Naya's Inn",
      "category": "building",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 7,
          "revisions": {
            "7": {
              "name": "Naya's Inn",
              "tier": 1,
              "revision": 7,
              "status": "live",
              "width": 3,
              "height": 2,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/naya-s-inn/tier-1/revision-7/down.webp",
                "right": "img/Buildings/Camp Runtime/naya-s-inn/tier-1/revision-7/right.webp",
                "up": "img/Buildings/Camp Runtime/naya-s-inn/tier-1/revision-7/up.webp",
                "left": "img/Buildings/Camp Runtime/naya-s-inn/tier-1/revision-7/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/naya-s-inn/tier-1/revision-7/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/naya-s-inn/tier-1/revision-7/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/naya-s-inn/tier-1/revision-7/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/naya-s-inn/tier-1/revision-7/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 5.0,
                  "height": 4.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 5.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 5.0,
                  "height": 4.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 5.0
                }
              },
              "animation": {
                "revision": 2,
                "status": "live",
                "baseRevision": 7,
                "familyId": "smoke-steam",
                "mode": "overlay-apng",
                "frameCount": 8,
                "frameDurationMs": 220,
                "sprites": {
                  "down": "img/Buildings/Camp Runtime/naya-s-inn/tier-1/animation-2/animation-down.webp",
                  "right": "img/Buildings/Camp Runtime/naya-s-inn/tier-1/animation-2/animation-right.webp",
                  "up": "img/Buildings/Camp Runtime/naya-s-inn/tier-1/animation-2/animation-up.webp",
                  "left": "img/Buildings/Camp Runtime/naya-s-inn/tier-1/animation-2/animation-left.webp"
                },
                "registration": {
                  "down": {
                    "width": 95,
                    "height": 145,
                    "baseWidth": 768,
                    "baseHeight": 512,
                    "offsetX": 482,
                    "offsetY": -43
                  },
                  "right": {
                    "width": 83,
                    "height": 139,
                    "baseWidth": 512,
                    "baseHeight": 768,
                    "offsetX": 178,
                    "offsetY": 36
                  },
                  "up": {
                    "width": 100,
                    "height": 154,
                    "baseWidth": 768,
                    "baseHeight": 512,
                    "offsetX": 176,
                    "offsetY": -34
                  },
                  "left": {
                    "width": 92,
                    "height": 156,
                    "baseWidth": 512,
                    "baseHeight": 768,
                    "offsetX": 255,
                    "offsetY": 164
                  }
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 1,
                        "y": 2,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        }
      }
    },
    "oldRadio": {
      "assetId": "old-radio",
      "name": "Old radio",
      "category": "decoration",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 2,
          "revisions": {
            "2": {
              "name": "Old radio",
              "tier": 1,
              "revision": 2,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/old-radio/tier-1/revision-2/down.webp",
                "right": "img/Buildings/Camp Runtime/old-radio/tier-1/revision-2/right.webp",
                "up": "img/Buildings/Camp Runtime/old-radio/tier-1/revision-2/up.webp",
                "left": "img/Buildings/Camp Runtime/old-radio/tier-1/revision-2/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/old-radio/tier-1/revision-2/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/old-radio/tier-1/revision-2/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/old-radio/tier-1/revision-2/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/old-radio/tier-1/revision-2/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              },
              "animation": {
                "revision": 2,
                "status": "live",
                "baseRevision": 2,
                "familyId": "music-notes",
                "mode": "overlay-apng",
                "frameCount": 8,
                "frameDurationMs": 180,
                "sprites": {
                  "down": "img/Buildings/Camp Runtime/old-radio/tier-1/animation-2/animation-down.webp",
                  "right": "img/Buildings/Camp Runtime/old-radio/tier-1/animation-2/animation-right.webp",
                  "up": "img/Buildings/Camp Runtime/old-radio/tier-1/animation-2/animation-up.webp",
                  "left": "img/Buildings/Camp Runtime/old-radio/tier-1/animation-2/animation-left.webp"
                },
                "registration": {
                  "down": {
                    "width": 154,
                    "height": 126,
                    "baseWidth": 360,
                    "baseHeight": 360,
                    "offsetX": 105,
                    "offsetY": -7
                  },
                  "right": {
                    "width": 30,
                    "height": 191,
                    "baseWidth": 360,
                    "baseHeight": 360,
                    "offsetX": 165,
                    "offsetY": -38
                  },
                  "up": {
                    "width": 154,
                    "height": 127,
                    "baseWidth": 360,
                    "baseHeight": 360,
                    "offsetX": 101,
                    "offsetY": -8
                  },
                  "left": {
                    "width": 30,
                    "height": 178,
                    "baseWidth": 360,
                    "baseHeight": 360,
                    "offsetX": 165,
                    "offsetY": -30
                  }
                }
              }
            }
          }
        }
      }
    },
    "operationTable": {
      "assetId": "operation-table",
      "name": "Operation Table",
      "category": "building",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 16,
          "revisions": {
            "16": {
              "name": "Operation Table",
              "tier": 1,
              "revision": 16,
              "status": "live",
              "width": 2,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/operation-table/tier-1/revision-16/down.webp",
                "right": "img/Buildings/Camp Runtime/operation-table/tier-1/revision-16/right.webp",
                "up": "img/Buildings/Camp Runtime/operation-table/tier-1/revision-16/up.webp",
                "left": "img/Buildings/Camp Runtime/operation-table/tier-1/revision-16/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/operation-table/tier-1/revision-16/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/operation-table/tier-1/revision-16/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/operation-table/tier-1/revision-16/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/operation-table/tier-1/revision-16/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 4.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 4.0
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 1,
                        "y": 1,
                        "side": "south"
                      },
                      {
                        "x": 0,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 2
                  }
                ]
              }
            }
          }
        }
      }
    },
    "pawsonry": {
      "assetId": "pawsonry",
      "name": "Pawsonry",
      "category": "production-building",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 7,
          "revisions": {
            "7": {
              "name": "Pawsonry",
              "tier": 1,
              "revision": 7,
              "status": "live",
              "width": 2,
              "height": 2,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/pawsonry/tier-1/revision-7/down.webp",
                "right": "img/Buildings/Camp Runtime/pawsonry/tier-1/revision-7/right.webp",
                "up": "img/Buildings/Camp Runtime/pawsonry/tier-1/revision-7/up.webp",
                "left": "img/Buildings/Camp Runtime/pawsonry/tier-1/revision-7/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/pawsonry/tier-1/revision-7/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/pawsonry/tier-1/revision-7/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/pawsonry/tier-1/revision-7/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/pawsonry/tier-1/revision-7/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "any-cell-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 2,
                        "side": "south"
                      },
                      {
                        "x": 1,
                        "y": 2,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        },
        "2": {
          "liveRevision": 2,
          "revisions": {
            "2": {
              "name": "Pawsonry",
              "tier": 2,
              "revision": 2,
              "status": "live",
              "width": 2,
              "height": 2,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/pawsonry/tier-2/revision-2/down.webp",
                "right": "img/Buildings/Camp Runtime/pawsonry/tier-2/revision-2/right.webp",
                "up": "img/Buildings/Camp Runtime/pawsonry/tier-2/revision-2/up.webp",
                "left": "img/Buildings/Camp Runtime/pawsonry/tier-2/revision-2/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/pawsonry/tier-2/revision-2/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/pawsonry/tier-2/revision-2/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/pawsonry/tier-2/revision-2/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/pawsonry/tier-2/revision-2/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "any-cell-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 2,
                        "side": "south"
                      },
                      {
                        "x": 1,
                        "y": 2,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        }
      }
    },
    "pebblePath": {
      "assetId": "pebble-path",
      "name": "Pebble path",
      "category": "path",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 1,
          "revisions": {
            "1": {
              "name": "Pebble path",
              "tier": 1,
              "revision": 1,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/pebble-path/tier-1/revision-1/down.webp",
                "right": "img/Buildings/Camp Runtime/pebble-path/tier-1/revision-1/down.webp",
                "up": "img/Buildings/Camp Runtime/pebble-path/tier-1/revision-1/down.webp",
                "left": "img/Buildings/Camp Runtime/pebble-path/tier-1/revision-1/down.webp"
              },
              "pathProfile": "organic",
              "buildingJoin": {
                "width": 0.32,
                "maxWidth": 0.8,
                "length": 0.34,
                "multiCellLength": 0.68,
                "textureScaleCells": 1.394,
                "merged": {
                  "outerInset": 0.09,
                  "innerWidth": 0.62,
                  "length": 0.8
                }
              }
            }
          }
        }
      }
    },
    "junkPebblePile": {
      "assetId": "junk-pebble-pile",
      "name": "Pile of Pebbles",
      "category": "junk",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 1,
          "revisions": {
            "1": {
              "name": "Pile of Pebbles",
              "tier": 1,
              "revision": 1,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/junk-pebble-pile/tier-1/revision-1/down.webp",
                "right": "img/Buildings/Camp Runtime/junk-pebble-pile/tier-1/revision-1/down.webp",
                "up": "img/Buildings/Camp Runtime/junk-pebble-pile/tier-1/revision-1/down.webp",
                "left": "img/Buildings/Camp Runtime/junk-pebble-pile/tier-1/revision-1/down.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/junk-pebble-pile/tier-1/revision-1/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/junk-pebble-pile/tier-1/revision-1/grounding-down.webp",
                "up": "img/Buildings/Camp Runtime/junk-pebble-pile/tier-1/revision-1/grounding-down.webp",
                "left": "img/Buildings/Camp Runtime/junk-pebble-pile/tier-1/revision-1/grounding-down.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 1.9,
                  "height": 1.9
                },
                "right": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 1.9,
                  "height": 1.9
                },
                "up": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 1.9,
                  "height": 1.9
                },
                "left": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 1.9,
                  "height": 1.9
                }
              },
              "gameplay": {
                "clearDurationSeconds": 600,
                "minCatLevel": 0,
                "requiredCats": 1
              }
            }
          }
        }
      }
    },
    "junkStoneBlockPile": {
      "assetId": "junk-stone-block-pile",
      "name": "Pile of Stone Blocks",
      "category": "junk",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 2,
          "revisions": {
            "2": {
              "name": "Pile of Stone Blocks",
              "tier": 1,
              "revision": 2,
              "status": "live",
              "width": 2,
              "height": 2,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/junk-stone-block-pile/tier-1/revision-2/down.webp",
                "right": "img/Buildings/Camp Runtime/junk-stone-block-pile/tier-1/revision-2/down.webp",
                "up": "img/Buildings/Camp Runtime/junk-stone-block-pile/tier-1/revision-2/down.webp",
                "left": "img/Buildings/Camp Runtime/junk-stone-block-pile/tier-1/revision-2/down.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/junk-stone-block-pile/tier-1/revision-2/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/junk-stone-block-pile/tier-1/revision-2/grounding-down.webp",
                "up": "img/Buildings/Camp Runtime/junk-stone-block-pile/tier-1/revision-2/grounding-down.webp",
                "left": "img/Buildings/Camp Runtime/junk-stone-block-pile/tier-1/revision-2/grounding-down.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 2.9
                },
                "right": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 2.9
                },
                "up": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 2.9
                },
                "left": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 2.9
                }
              },
              "gameplay": {
                "clearDurationSeconds": 4800,
                "minCatLevel": 8,
                "requiredCats": 3
              }
            }
          }
        }
      }
    },
    "sawmill": {
      "assetId": "sawmill",
      "name": "Sawmill",
      "category": "production-building",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 7,
          "revisions": {
            "7": {
              "name": "Sawmill",
              "tier": 1,
              "revision": 7,
              "status": "live",
              "width": 2,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/sawmill/tier-1/revision-7/down.webp",
                "right": "img/Buildings/Camp Runtime/sawmill/tier-1/revision-7/right.webp",
                "up": "img/Buildings/Camp Runtime/sawmill/tier-1/revision-7/up.webp",
                "left": "img/Buildings/Camp Runtime/sawmill/tier-1/revision-7/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/sawmill/tier-1/revision-7/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/sawmill/tier-1/revision-7/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/sawmill/tier-1/revision-7/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/sawmill/tier-1/revision-7/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 4.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 4.0
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "any-cell-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 1,
                        "side": "south"
                      },
                      {
                        "x": 1,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        }
      }
    },
    "smallFountain": {
      "assetId": "small-fountain",
      "name": "Small fountain",
      "category": "decoration",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 5,
          "revisions": {
            "5": {
              "name": "Small fountain",
              "tier": 1,
              "revision": 5,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/small-fountain/tier-1/revision-5/down.webp",
                "right": "img/Buildings/Camp Runtime/small-fountain/tier-1/revision-5/right.webp",
                "up": "img/Buildings/Camp Runtime/small-fountain/tier-1/revision-5/up.webp",
                "left": "img/Buildings/Camp Runtime/small-fountain/tier-1/revision-5/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/small-fountain/tier-1/revision-5/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/small-fountain/tier-1/revision-5/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/small-fountain/tier-1/revision-5/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/small-fountain/tier-1/revision-5/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              },
              "animation": {
                "revision": 3,
                "status": "live",
                "baseRevision": 5,
                "familyId": "water-jet",
                "mode": "overlay-apng",
                "frameCount": 8,
                "frameDurationMs": 150,
                "sprites": {
                  "down": "img/Buildings/Camp Runtime/small-fountain/tier-1/animation-3/animation-down.webp",
                  "right": "img/Buildings/Camp Runtime/small-fountain/tier-1/animation-3/animation-right.webp",
                  "up": "img/Buildings/Camp Runtime/small-fountain/tier-1/animation-3/animation-up.webp",
                  "left": "img/Buildings/Camp Runtime/small-fountain/tier-1/animation-3/animation-left.webp"
                },
                "registration": {
                  "down": {
                    "width": 188,
                    "height": 199,
                    "baseWidth": 420,
                    "baseHeight": 420,
                    "offsetX": 116,
                    "offsetY": 33
                  },
                  "right": {
                    "width": 188,
                    "height": 199,
                    "baseWidth": 420,
                    "baseHeight": 420,
                    "offsetX": 116,
                    "offsetY": 33
                  },
                  "up": {
                    "width": 188,
                    "height": 199,
                    "baseWidth": 420,
                    "baseHeight": 420,
                    "offsetX": 116,
                    "offsetY": 33
                  },
                  "left": {
                    "width": 188,
                    "height": 199,
                    "baseWidth": 420,
                    "baseHeight": 420,
                    "offsetX": 116,
                    "offsetY": 33
                  }
                }
              }
            }
          }
        }
      }
    },
    "storage": {
      "assetId": "small-storage-shed",
      "name": "Small Storage Shed",
      "category": "building",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 5,
          "revisions": {
            "5": {
              "name": "Small Storage Shed",
              "tier": 1,
              "revision": 5,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/small-storage-shed/tier-1/revision-5/down.webp",
                "right": "img/Buildings/Camp Runtime/small-storage-shed/tier-1/revision-5/right.webp",
                "up": "img/Buildings/Camp Runtime/small-storage-shed/tier-1/revision-5/up.webp",
                "left": "img/Buildings/Camp Runtime/small-storage-shed/tier-1/revision-5/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/small-storage-shed/tier-1/revision-5/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/small-storage-shed/tier-1/revision-5/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/small-storage-shed/tier-1/revision-5/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/small-storage-shed/tier-1/revision-5/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              },
              "stickerSlot": {
                "id": "front-surface",
                "enabled": false,
                "mode": "surface",
                "category": "storage",
                "anchors": {
                  "down": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.5,
                      "y": 0.3
                    }
                  },
                  "right": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.5,
                      "y": 0.3
                    }
                  },
                  "up": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.5,
                      "y": 0.3
                    }
                  },
                  "left": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.5,
                      "y": 0.3
                    }
                  }
                },
                "anchorReview": true,
                "required": true,
                "baseSticker": true,
                "defaultScale": 1.5,
                "defaultAnchorChoice": "auto",
                "defaultStickerId": "storage-stacked-boxes",
                "defaultColorId": "kraft"
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        },
        "2": {
          "liveRevision": 3,
          "revisions": {
            "3": {
              "name": "Small Storage Shed",
              "tier": 2,
              "revision": 3,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/small-storage-shed/tier-2/revision-3/down.webp",
                "right": "img/Buildings/Camp Runtime/small-storage-shed/tier-2/revision-3/right.webp",
                "up": "img/Buildings/Camp Runtime/small-storage-shed/tier-2/revision-3/up.webp",
                "left": "img/Buildings/Camp Runtime/small-storage-shed/tier-2/revision-3/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/small-storage-shed/tier-2/revision-3/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/small-storage-shed/tier-2/revision-3/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/small-storage-shed/tier-2/revision-3/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/small-storage-shed/tier-2/revision-3/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              },
              "stickerSlot": {
                "id": "front-surface",
                "enabled": true,
                "mode": "surface",
                "category": "storage",
                "anchors": {
                  "down": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.5,
                      "y": 0.3
                    }
                  },
                  "right": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.5,
                      "y": 0.3
                    }
                  },
                  "up": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.5,
                      "y": 0.3
                    }
                  },
                  "left": {
                    "auto": "surface",
                    "surface": {
                      "x": 0.5,
                      "y": 0.3
                    }
                  }
                },
                "anchorReview": true,
                "required": true,
                "baseSticker": true,
                "defaultScale": 1.5,
                "defaultAnchorChoice": "auto",
                "defaultStickerId": "storage-stacked-boxes",
                "defaultColorId": "kraft"
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        }
      }
    },
    "snowyGreenBush": {
      "assetId": "snowy-green-bush",
      "name": "Snowy Green Bush",
      "category": "junk",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 1,
          "revisions": {
            "1": {
              "name": "Snowy Green Bush",
              "tier": 1,
              "revision": 1,
              "status": "live",
              "width": 2,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/snowy-green-bush/tier-1/revision-1/down.webp",
                "right": "img/Buildings/Camp Runtime/snowy-green-bush/tier-1/revision-1/down.webp",
                "up": "img/Buildings/Camp Runtime/snowy-green-bush/tier-1/revision-1/down.webp",
                "left": "img/Buildings/Camp Runtime/snowy-green-bush/tier-1/revision-1/down.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/snowy-green-bush/tier-1/revision-1/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/snowy-green-bush/tier-1/revision-1/grounding-down.webp",
                "up": "img/Buildings/Camp Runtime/snowy-green-bush/tier-1/revision-1/grounding-down.webp",
                "left": "img/Buildings/Camp Runtime/snowy-green-bush/tier-1/revision-1/grounding-down.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                },
                "right": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                },
                "up": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                },
                "left": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                }
              }
            }
          }
        }
      }
    },
    "stonePavedPath": {
      "assetId": "stone-paved-path",
      "name": "Stone Paved path",
      "category": "path",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 1,
          "revisions": {
            "1": {
              "name": "Stone Paved path",
              "tier": 1,
              "revision": 1,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/stone-paved-path/tier-1/revision-1/down.webp",
                "right": "img/Buildings/Camp Runtime/stone-paved-path/tier-1/revision-1/down.webp",
                "up": "img/Buildings/Camp Runtime/stone-paved-path/tier-1/revision-1/down.webp",
                "left": "img/Buildings/Camp Runtime/stone-paved-path/tier-1/revision-1/down.webp"
              },
              "pathProfile": "constructed",
              "buildingJoin": {
                "width": 0.32,
                "maxWidth": 0.8,
                "length": 0.34,
                "multiCellLength": 0.68,
                "textureScaleCells": 1.394,
                "merged": {
                  "outerInset": 0.09,
                  "innerWidth": 0.62,
                  "length": 0.8
                }
              }
            }
          }
        }
      }
    },
    "stoneStorageShed": {
      "assetId": "stone-storage-shed",
      "name": "Stone Storage Shed",
      "category": "building",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 2,
          "revisions": {
            "2": {
              "name": "Stone Storage Shed",
              "tier": 1,
              "revision": 2,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/stone-storage-shed/tier-1/revision-2/down.webp",
                "right": "img/Buildings/Camp Runtime/stone-storage-shed/tier-1/revision-2/right.webp",
                "up": "img/Buildings/Camp Runtime/stone-storage-shed/tier-1/revision-2/up.webp",
                "left": "img/Buildings/Camp Runtime/stone-storage-shed/tier-1/revision-2/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/stone-storage-shed/tier-1/revision-2/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/stone-storage-shed/tier-1/revision-2/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/stone-storage-shed/tier-1/revision-2/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/stone-storage-shed/tier-1/revision-2/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        },
        "2": {
          "liveRevision": 2,
          "revisions": {
            "2": {
              "name": "Stone Storage Shed",
              "tier": 2,
              "revision": 2,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/stone-storage-shed/tier-2/revision-2/down.webp",
                "right": "img/Buildings/Camp Runtime/stone-storage-shed/tier-2/revision-2/right.webp",
                "up": "img/Buildings/Camp Runtime/stone-storage-shed/tier-2/revision-2/up.webp",
                "left": "img/Buildings/Camp Runtime/stone-storage-shed/tier-2/revision-2/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/stone-storage-shed/tier-2/revision-2/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/stone-storage-shed/tier-2/revision-2/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/stone-storage-shed/tier-2/revision-2/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/stone-storage-shed/tier-2/revision-2/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        }
      }
    },
    "junkTallGrass": {
      "assetId": "junk-tall-grass",
      "name": "Tall Green Grass",
      "category": "junk",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 7,
          "revisions": {
            "7": {
              "name": "Tall Green Grass",
              "tier": 1,
              "revision": 7,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/junk-tall-grass/tier-1/revision-7/down.webp",
                "right": "img/Buildings/Camp Runtime/junk-tall-grass/tier-1/revision-7/down.webp",
                "up": "img/Buildings/Camp Runtime/junk-tall-grass/tier-1/revision-7/down.webp",
                "left": "img/Buildings/Camp Runtime/junk-tall-grass/tier-1/revision-7/down.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/junk-tall-grass/tier-1/revision-7/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/junk-tall-grass/tier-1/revision-7/grounding-down.webp",
                "up": "img/Buildings/Camp Runtime/junk-tall-grass/tier-1/revision-7/grounding-down.webp",
                "left": "img/Buildings/Camp Runtime/junk-tall-grass/tier-1/revision-7/grounding-down.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 1.9,
                  "height": 1.9
                },
                "right": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 1.9,
                  "height": 1.9
                },
                "up": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 1.9,
                  "height": 1.9
                },
                "left": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 1.9,
                  "height": 1.9
                }
              },
              "gameplay": {
                "clearDurationSeconds": 360,
                "minCatLevel": 0,
                "requiredCats": 1
              }
            }
          }
        }
      }
    },
    "tannery": {
      "assetId": "tannery",
      "name": "Tannery",
      "category": "production-building",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 3,
          "revisions": {
            "3": {
              "name": "Tannery",
              "tier": 1,
              "revision": 3,
              "status": "live",
              "width": 2,
              "height": 2,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/tannery/tier-1/revision-3/down.webp",
                "right": "img/Buildings/Camp Runtime/tannery/tier-1/revision-3/right.webp",
                "up": "img/Buildings/Camp Runtime/tannery/tier-1/revision-3/up.webp",
                "left": "img/Buildings/Camp Runtime/tannery/tier-1/revision-3/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/tannery/tier-1/revision-3/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/tannery/tier-1/revision-3/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/tannery/tier-1/revision-3/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/tannery/tier-1/revision-3/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 4.0,
                  "height": 4.0
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "work-area",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 1,
                        "y": 2,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        }
      }
    },
    "junkThornBush": {
      "assetId": "junk-thorn-bush",
      "name": "Thorny Bramble Bush",
      "category": "junk",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 2,
          "revisions": {
            "2": {
              "name": "Thorny Bramble Bush",
              "tier": 1,
              "revision": 2,
              "status": "live",
              "width": 2,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/junk-thorn-bush/tier-1/revision-2/down.webp",
                "right": "img/Buildings/Camp Runtime/junk-thorn-bush/tier-1/revision-2/down.webp",
                "up": "img/Buildings/Camp Runtime/junk-thorn-bush/tier-1/revision-2/down.webp",
                "left": "img/Buildings/Camp Runtime/junk-thorn-bush/tier-1/revision-2/down.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/junk-thorn-bush/tier-1/revision-2/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/junk-thorn-bush/tier-1/revision-2/grounding-down.webp",
                "up": "img/Buildings/Camp Runtime/junk-thorn-bush/tier-1/revision-2/grounding-down.webp",
                "left": "img/Buildings/Camp Runtime/junk-thorn-bush/tier-1/revision-2/grounding-down.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                },
                "right": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                },
                "up": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                },
                "left": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 1.9
                }
              },
              "gameplay": {
                "clearDurationSeconds": 2400,
                "minCatLevel": 5,
                "requiredCats": 2
              }
            }
          }
        }
      }
    },
    "catTreeV2": {
      "assetId": "cat-tree-v2",
      "name": "Wood Cat Tree",
      "category": "decoration",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 3,
          "revisions": {
            "3": {
              "name": "Wood Cat Tree",
              "tier": 1,
              "revision": 3,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/cat-tree-v2/tier-1/revision-3/down.webp",
                "right": "img/Buildings/Camp Runtime/cat-tree-v2/tier-1/revision-3/right.webp",
                "up": "img/Buildings/Camp Runtime/cat-tree-v2/tier-1/revision-3/up.webp",
                "left": "img/Buildings/Camp Runtime/cat-tree-v2/tier-1/revision-3/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/cat-tree-v2/tier-1/revision-3/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/cat-tree-v2/tier-1/revision-3/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/cat-tree-v2/tier-1/revision-3/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/cat-tree-v2/tier-1/revision-3/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        }
      }
    },
    "woodCathouse": {
      "assetId": "wood-cathouse",
      "name": "Wood Cathouse",
      "category": "house",
      "placeable": true,
      "tiers": {
        "1": {
          "liveRevision": 9,
          "revisions": {
            "9": {
              "name": "Wood Cathouse",
              "tier": 1,
              "revision": 9,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/wood-cathouse/tier-1/revision-9/down.webp",
                "right": "img/Buildings/Camp Runtime/wood-cathouse/tier-1/revision-9/right.webp",
                "up": "img/Buildings/Camp Runtime/wood-cathouse/tier-1/revision-9/up.webp",
                "left": "img/Buildings/Camp Runtime/wood-cathouse/tier-1/revision-9/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/wood-cathouse/tier-1/revision-9/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/wood-cathouse/tier-1/revision-9/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/wood-cathouse/tier-1/revision-9/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/wood-cathouse/tier-1/revision-9/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        },
        "2": {
          "liveRevision": 7,
          "revisions": {
            "7": {
              "name": "Wood Cathouse",
              "tier": 2,
              "revision": 7,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/wood-cathouse/tier-2/revision-7/down.webp",
                "right": "img/Buildings/Camp Runtime/wood-cathouse/tier-2/revision-7/right.webp",
                "up": "img/Buildings/Camp Runtime/wood-cathouse/tier-2/revision-7/up.webp",
                "left": "img/Buildings/Camp Runtime/wood-cathouse/tier-2/revision-7/left.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/wood-cathouse/tier-2/revision-7/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/wood-cathouse/tier-2/revision-7/grounding-right.webp",
                "up": "img/Buildings/Camp Runtime/wood-cathouse/tier-2/revision-7/grounding-up.webp",
                "left": "img/Buildings/Camp Runtime/wood-cathouse/tier-2/revision-7/grounding-left.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "right": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "up": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                },
                "left": {
                  "x": -1.0,
                  "y": -1.0,
                  "width": 3.0,
                  "height": 3.0
                }
              },
              "animation": {
                "revision": 3,
                "status": "live",
                "baseRevision": 7,
                "familyId": "smoke-steam",
                "mode": "overlay-apng",
                "frameCount": 8,
                "frameDurationMs": 220,
                "sprites": {
                  "down": "img/Buildings/Camp Runtime/wood-cathouse/tier-2/animation-3/animation-down.webp",
                  "right": "img/Buildings/Camp Runtime/wood-cathouse/tier-2/animation-3/animation-right.webp",
                  "up": "img/Buildings/Camp Runtime/wood-cathouse/tier-2/animation-3/animation-up.webp",
                  "left": "img/Buildings/Camp Runtime/wood-cathouse/tier-2/animation-3/animation-left.webp"
                },
                "registration": {
                  "down": {
                    "width": 60,
                    "height": 122,
                    "baseWidth": 360,
                    "baseHeight": 360,
                    "offsetX": 227,
                    "offsetY": -112
                  },
                  "right": {
                    "width": 51,
                    "height": 126,
                    "baseWidth": 360,
                    "baseHeight": 360,
                    "offsetX": 124,
                    "offsetY": -147
                  },
                  "up": {
                    "width": 61,
                    "height": 124,
                    "baseWidth": 360,
                    "baseHeight": 360,
                    "offsetX": 71,
                    "offsetY": -69
                  },
                  "left": {
                    "width": 52,
                    "height": 126,
                    "baseWidth": 360,
                    "baseHeight": 360,
                    "offsetX": 186,
                    "offsetY": -38
                  }
                }
              },
              "access": {
                "activationPolicy": "all-ports-reachable",
                "ports": [
                  {
                    "id": "access-1",
                    "side": "south",
                    "cellPolicy": "all-cells-reachable",
                    "approachCells": [
                      {
                        "x": 0,
                        "y": 1,
                        "side": "south"
                      }
                    ],
                    "minimumReachableCells": 1
                  }
                ]
              }
            }
          }
        }
      }
    }
  },
  "environmentAssets": {
    "tree": {
      "assetId": "garden-tree",
      "name": "Garden Tree",
      "category": "environment",
      "placeable": false,
      "tiers": {
        "1": {
          "liveRevision": 10,
          "revisions": {
            "10": {
              "name": "Garden Tree",
              "tier": 1,
              "revision": 10,
              "status": "live",
              "width": 2,
              "height": 2,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/garden-tree/tier-1/revision-10/down.webp",
                "right": "img/Buildings/Camp Runtime/garden-tree/tier-1/revision-10/down.webp",
                "up": "img/Buildings/Camp Runtime/garden-tree/tier-1/revision-10/down.webp",
                "left": "img/Buildings/Camp Runtime/garden-tree/tier-1/revision-10/down.webp"
              },
              "groundingSprites": {
                "down": "img/Buildings/Camp Runtime/garden-tree/tier-1/revision-10/grounding-down.webp",
                "right": "img/Buildings/Camp Runtime/garden-tree/tier-1/revision-10/grounding-down.webp",
                "up": "img/Buildings/Camp Runtime/garden-tree/tier-1/revision-10/grounding-down.webp",
                "left": "img/Buildings/Camp Runtime/garden-tree/tier-1/revision-10/grounding-down.webp"
              },
              "groundingBounds": {
                "down": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 2.9
                },
                "right": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 2.9
                },
                "up": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 2.9
                },
                "left": {
                  "x": -0.45,
                  "y": -0.45,
                  "width": 2.9,
                  "height": 2.9
                }
              },
              "animation": {
                "revision": 5,
                "status": "live",
                "baseRevision": 10,
                "familyId": "foliage-rustle",
                "mode": "overlay-apng",
                "frameCount": 8,
                "frameDurationMs": 92,
                "sprites": {
                  "down": "img/Buildings/Camp Runtime/garden-tree/tier-1/animation-5/animation-down.webp",
                  "right": "img/Buildings/Camp Runtime/garden-tree/tier-1/animation-5/animation-down.webp",
                  "up": "img/Buildings/Camp Runtime/garden-tree/tier-1/animation-5/animation-down.webp",
                  "left": "img/Buildings/Camp Runtime/garden-tree/tier-1/animation-5/animation-down.webp"
                },
                "composition": "replace-base",
                "registration": {
                  "down": {
                    "width": 512,
                    "height": 512,
                    "baseWidth": 512,
                    "baseHeight": 512,
                    "offsetX": 0,
                    "offsetY": 0
                  },
                  "right": {
                    "width": 512,
                    "height": 512,
                    "baseWidth": 512,
                    "baseHeight": 512,
                    "offsetX": 0,
                    "offsetY": 0
                  },
                  "up": {
                    "width": 512,
                    "height": 512,
                    "baseWidth": 512,
                    "baseHeight": 512,
                    "offsetX": 0,
                    "offsetY": 0
                  },
                  "left": {
                    "width": 512,
                    "height": 512,
                    "baseWidth": 512,
                    "baseHeight": 512,
                    "offsetX": 0,
                    "offsetY": 0
                  }
                }
              },
              "spriteBounds": {
                "down": {
                  "canvasWidth": 512,
                  "canvasHeight": 512,
                  "left": 20,
                  "top": 39,
                  "right": 491,
                  "bottom": 473
                },
                "right": {
                  "canvasWidth": 512,
                  "canvasHeight": 512,
                  "left": 20,
                  "top": 39,
                  "right": 491,
                  "bottom": 473
                },
                "up": {
                  "canvasWidth": 512,
                  "canvasHeight": 512,
                  "left": 20,
                  "top": 39,
                  "right": 491,
                  "bottom": 473
                },
                "left": {
                  "canvasWidth": 512,
                  "canvasHeight": 512,
                  "left": 20,
                  "top": 39,
                  "right": 491,
                  "bottom": 473
                }
              }
            }
          }
        }
      }
    }
  },
  "edgeAssets": {
    "campBoundaryFence": {
      "assetId": "camp-boundary-fence",
      "name": "Camp Boundary Fence",
      "category": "fence",
      "placeable": false,
      "tiers": {
        "1": {
          "liveRevision": 3,
          "revisions": {
            "3": {
              "name": "Camp Boundary Fence",
              "tier": 1,
              "revision": 3,
              "status": "live",
              "width": 1,
              "height": 1,
              "sprites": {
                "down": "img/Buildings/Camp Runtime/camp-boundary-fence/tier-1/revision-3/down.webp",
                "right": "img/Buildings/Camp Runtime/camp-boundary-fence/tier-1/revision-3/right.webp",
                "up": "img/Buildings/Camp Runtime/camp-boundary-fence/tier-1/revision-3/up.webp",
                "left": "img/Buildings/Camp Runtime/camp-boundary-fence/tier-1/revision-3/left.webp"
              },
              "spriteBounds": {
                "down": {
                  "canvasWidth": 360,
                  "canvasHeight": 360,
                  "left": 41,
                  "top": 93,
                  "right": 319,
                  "bottom": 250
                },
                "right": {
                  "canvasWidth": 360,
                  "canvasHeight": 360,
                  "left": 39,
                  "top": 94,
                  "right": 321,
                  "bottom": 249
                },
                "up": {
                  "canvasWidth": 360,
                  "canvasHeight": 360,
                  "left": 42,
                  "top": 93,
                  "right": 320,
                  "bottom": 253
                },
                "left": {
                  "canvasWidth": 360,
                  "canvasHeight": 360,
                  "left": 39,
                  "top": 95,
                  "right": 318,
                  "bottom": 252
                }
              },
              "edgeSprites": {
                "horizontalA": "img/Buildings/Camp Runtime/camp-boundary-fence/tier-1/revision-3/edge-horizontalA.webp",
                "horizontalB": "img/Buildings/Camp Runtime/camp-boundary-fence/tier-1/revision-3/edge-horizontalB.webp",
                "verticalA": "img/Buildings/Camp Runtime/camp-boundary-fence/tier-1/revision-3/edge-verticalA.webp",
                "verticalB": "img/Buildings/Camp Runtime/camp-boundary-fence/tier-1/revision-3/edge-verticalB.webp",
                "post": "img/Buildings/Camp Runtime/camp-boundary-fence/tier-1/revision-3/edge-post.webp"
              },
              "edgeForegroundSprites": {
                "verticalA": "img/Buildings/Camp Runtime/camp-boundary-fence/tier-1/revision-3/edge-foreground-verticalA.webp",
                "verticalB": "img/Buildings/Camp Runtime/camp-boundary-fence/tier-1/revision-3/edge-foreground-verticalB.webp"
              }
            }
          }
        }
      }
    }
  }
});
})(typeof window !== "undefined" ? window : globalThis);
