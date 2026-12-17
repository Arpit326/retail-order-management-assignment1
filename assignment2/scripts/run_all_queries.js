// Assignment 2 runner — Arpit Ganotra | 075012
const f1 = db.getSiblingDB("F1_analytics_2015-2026");
const required = ["driver_standings", "constructor_standings", "drivers", "constructors"];
required.forEach(name => { if (!f1.getCollectionNames().includes(name)) throw new Error("Missing collection: " + name + ". Follow assignment2/data/README.md."); });
print("Database: " + f1.getName());
// Run in mongosh after connecting to MongoDB Atlas.
// Database: F1_analytics_2015-2026

const driverMomentum = [
  {
    "$setWindowFields": {
      "partitionBy": "$year",
      "sortBy": {
        "round": 1
      },
      "output": {
        "seasonFinalRound": {
          "$max": "$round",
          "window": {
            "documents": [
              "unbounded",
              "unbounded"
            ]
          }
        }
      }
    }
  },
  {
    "$addFields": {
      "midSeasonRound": {
        "$ceil": {
          "$divide": [
            "$seasonFinalRound",
            2
          ]
        }
      }
    }
  },
  {
    "$group": {
      "_id": {
        "year": "$year",
        "driverId": "$driverId"
      },
      "midSeasonPoints": {
        "$max": {
          "$cond": [
            {
              "$eq": [
                "$round",
                "$midSeasonRound"
              ]
            },
            "$points",
            null
          ]
        }
      },
      "finalSeasonPoints": {
        "$max": {
          "$cond": [
            {
              "$eq": [
                "$round",
                "$seasonFinalRound"
              ]
            },
            "$points",
            null
          ]
        }
      },
      "midSeasonPosition": {
        "$max": {
          "$cond": [
            {
              "$eq": [
                "$round",
                "$midSeasonRound"
              ]
            },
            "$positionNumber",
            null
          ]
        }
      },
      "finalSeasonPosition": {
        "$max": {
          "$cond": [
            {
              "$eq": [
                "$round",
                "$seasonFinalRound"
              ]
            },
            "$positionNumber",
            null
          ]
        }
      },
      "seasonFinalRound": {
        "$max": "$seasonFinalRound"
      },
      "midSeasonRound": {
        "$max": "$midSeasonRound"
      }
    }
  },
  {
    "$match": {
      "midSeasonPoints": {
        "$ne": null
      },
      "finalSeasonPoints": {
        "$ne": null
      }
    }
  },
  {
    "$addFields": {
      "secondHalfPoints": {
        "$subtract": [
          "$finalSeasonPoints",
          "$midSeasonPoints"
        ]
      },
      "championshipPositionChange": {
        "$subtract": [
          "$midSeasonPosition",
          "$finalSeasonPosition"
        ]
      }
    }
  },
  {
    "$sort": {
      "_id.year": 1,
      "secondHalfPoints": -1
    }
  },
  {
    "$project": {
      "_id": 0,
      "season": "$_id.year",
      "driverId": "$_id.driverId",
      "midSeasonRound": 1,
      "seasonFinalRound": 1,
      "midSeasonPoints": 1,
      "finalSeasonPoints": 1,
      "secondHalfPoints": 1,
      "midSeasonPosition": 1,
      "finalSeasonPosition": 1,
      "championshipPositionChange": 1
    }
  }
];
const driverPositionRecovery = [
  {
    "$setWindowFields": {
      "partitionBy": "$year",
      "sortBy": {
        "round": 1
      },
      "output": {
        "seasonFinalRound": {
          "$max": "$round",
          "window": {
            "documents": [
              "unbounded",
              "unbounded"
            ]
          }
        }
      }
    }
  },
  {
    "$addFields": {
      "midSeasonRound": {
        "$ceil": {
          "$divide": [
            "$seasonFinalRound",
            2
          ]
        }
      }
    }
  },
  {
    "$group": {
      "_id": {
        "year": "$year",
        "driverId": "$driverId"
      },
      "midSeasonPosition": {
        "$max": {
          "$cond": [
            {
              "$eq": [
                "$round",
                "$midSeasonRound"
              ]
            },
            "$positionNumber",
            null
          ]
        }
      },
      "finalSeasonPosition": {
        "$max": {
          "$cond": [
            {
              "$eq": [
                "$round",
                "$seasonFinalRound"
              ]
            },
            "$positionNumber",
            null
          ]
        }
      },
      "midSeasonPoints": {
        "$max": {
          "$cond": [
            {
              "$eq": [
                "$round",
                "$midSeasonRound"
              ]
            },
            "$points",
            null
          ]
        }
      },
      "finalSeasonPoints": {
        "$max": {
          "$cond": [
            {
              "$eq": [
                "$round",
                "$seasonFinalRound"
              ]
            },
            "$points",
            null
          ]
        }
      },
      "midSeasonRound": {
        "$max": "$midSeasonRound"
      },
      "seasonFinalRound": {
        "$max": "$seasonFinalRound"
      }
    }
  },
  {
    "$match": {
      "midSeasonPosition": {
        "$ne": null
      },
      "finalSeasonPosition": {
        "$ne": null
      }
    }
  },
  {
    "$addFields": {
      "positionsImproved": {
        "$subtract": [
          "$midSeasonPosition",
          "$finalSeasonPosition"
        ]
      },
      "pointsAddedAfterMidSeason": {
        "$subtract": [
          "$finalSeasonPoints",
          "$midSeasonPoints"
        ]
      }
    }
  },
  {
    "$sort": {
      "_id.year": 1,
      "positionsImproved": -1,
      "pointsAddedAfterMidSeason": -1
    }
  },
  {
    "$project": {
      "_id": 0,
      "season": "$_id.year",
      "driverId": "$_id.driverId",
      "midSeasonRound": 1,
      "seasonFinalRound": 1,
      "midSeasonPosition": 1,
      "finalSeasonPosition": 1,
      "positionsImproved": 1,
      "pointsAddedAfterMidSeason": 1
    }
  }
];
const constructorSeasonalShift = [
  {
    "$setWindowFields": {
      "partitionBy": "$year",
      "sortBy": {
        "round": 1
      },
      "output": {
        "seasonFinalRound": {
          "$max": "$round",
          "window": {
            "documents": [
              "unbounded",
              "unbounded"
            ]
          }
        }
      }
    }
  },
  {
    "$addFields": {
      "midSeasonRound": {
        "$ceil": {
          "$divide": [
            "$seasonFinalRound",
            2
          ]
        }
      }
    }
  },
  {
    "$group": {
      "_id": {
        "year": "$year",
        "constructorId": "$constructorId"
      },
      "midSeasonPoints": {
        "$max": {
          "$cond": [
            {
              "$eq": [
                "$round",
                "$midSeasonRound"
              ]
            },
            "$points",
            null
          ]
        }
      },
      "finalSeasonPoints": {
        "$max": {
          "$cond": [
            {
              "$eq": [
                "$round",
                "$seasonFinalRound"
              ]
            },
            "$points",
            null
          ]
        }
      },
      "midSeasonPosition": {
        "$max": {
          "$cond": [
            {
              "$eq": [
                "$round",
                "$midSeasonRound"
              ]
            },
            "$positionNumber",
            null
          ]
        }
      },
      "finalSeasonPosition": {
        "$max": {
          "$cond": [
            {
              "$eq": [
                "$round",
                "$seasonFinalRound"
              ]
            },
            "$positionNumber",
            null
          ]
        }
      },
      "midSeasonRound": {
        "$max": "$midSeasonRound"
      },
      "seasonFinalRound": {
        "$max": "$seasonFinalRound"
      }
    }
  },
  {
    "$match": {
      "midSeasonPoints": {
        "$ne": null
      },
      "finalSeasonPoints": {
        "$ne": null
      }
    }
  },
  {
    "$addFields": {
      "secondHalfPoints": {
        "$subtract": [
          "$finalSeasonPoints",
          "$midSeasonPoints"
        ]
      },
      "pointsChangePct": {
        "$cond": [
          {
            "$gt": [
              "$midSeasonPoints",
              0
            ]
          },
          {
            "$multiply": [
              {
                "$divide": [
                  {
                    "$subtract": [
                      "$finalSeasonPoints",
                      "$midSeasonPoints"
                    ]
                  },
                  "$midSeasonPoints"
                ]
              },
              100
            ]
          },
          null
        ]
      },
      "positionsImproved": {
        "$subtract": [
          "$midSeasonPosition",
          "$finalSeasonPosition"
        ]
      }
    }
  },
  {
    "$sort": {
      "_id.year": 1,
      "secondHalfPoints": -1
    }
  },
  {
    "$project": {
      "_id": 0,
      "season": "$_id.year",
      "constructorId": "$_id.constructorId",
      "midSeasonRound": 1,
      "seasonFinalRound": 1,
      "midSeasonPoints": 1,
      "finalSeasonPoints": 1,
      "secondHalfPoints": 1,
      "pointsChangePct": 1,
      "midSeasonPosition": 1,
      "finalSeasonPosition": 1,
      "positionsImproved": 1
    }
  }
];

f1.driver_standings.aggregate(driverMomentum).forEach(doc => printjson(doc));
f1.driver_standings.aggregate(driverPositionRecovery).forEach(doc => printjson(doc));
f1.constructor_standings.aggregate(constructorSeasonalShift).forEach(doc => printjson(doc));
