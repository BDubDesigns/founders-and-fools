import { describe, expect, it } from "vitest";

import type { GameState, ProductCard } from "./types.js";

const textModelCard = {
  id: "card-text-model",
  name: "Develop Text Model",
  kind: "product",
  rarity: "common",
  capitalCost: 5,
  rulesText: "Develop a text model.",
  tags: ["product", "text"],
  category: "textModel",
  tier: 1,
  computeReserved: 10,
  capitalPerTurn: 4,
} satisfies ProductCard;

const gameState = {
  players: {
    "player-one": {
      id: "player-one",
      company: {
        id: "open-eye",
        name: "OpenEye",
        startingCapital: 10,
        startingComputeCapacity: 20,
        startingSharesOwned: 100,
        startingCompanyValue: 0,
      },
      capital: 10,
      compute: {
        capacity: 20,
        available: 20,
        reserved: 0,
      },
      sharesOwned: 100,
      companyValue: 0,
      deck: [textModelCard],
      hand: [],
      discardPile: [],
      peopleOnBoard: [],
      infrastructureOnBoard: [],
      productsOnBoard: [],
    },
  },
  currentPlayerId: "player-one",
  turnNumber: 1,
  targetCompanyValue: 100,
} satisfies GameState;

describe("core game types", () => {
  it("represent a minimal game-state data shape", () => {
    expect(gameState.players["player-one"]?.deck[0]).toEqual(textModelCard);
    expect(gameState.targetCompanyValue).toBe(100);
  });
});
