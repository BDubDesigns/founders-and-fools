export type PlayerId = string;
export type CompanyId = string;
export type CardId = string;
export type ProductId = string;

export type Capital = number;
export type ComputeCapacity = number;
export type SharesOwned = number;
export type CompanyValue = number;

export interface ComputeState {
  capacity: ComputeCapacity;
  available: ComputeCapacity;
  reserved: ComputeCapacity;
}

export interface GameState {
  players: Record<PlayerId, PlayerState>;
  currentPlayerId: PlayerId;
  turnNumber: number;
  targetCompanyValue: CompanyValue;
  winnerId?: PlayerId;
}

export interface PlayerState {
  id: PlayerId;
  company: Company;
  capital: Capital;
  compute: ComputeState;
  sharesOwned: SharesOwned;
  companyValue: CompanyValue;
  deck: Card[];
  hand: Card[];
  discardPile: Card[];
  peopleOnBoard: PersonCard[];
  infrastructureOnBoard: InfrastructureCard[];
  productsOnBoard: Product[];
}

export interface Company {
  id: CompanyId;
  name: string;
  startingCapital: Capital;
  startingComputeCapacity: ComputeCapacity;
  startingSharesOwned: SharesOwned;
  startingCompanyValue: CompanyValue;
}

export type ProductCategory =
  | "textModel"
  | "imageGenerator"
  | "videoGenerator"
  | "agentPlatform"
  | "agiProject";

export type ProductTier = number;

export type ProductStatus = "available" | "running" | "retired";

export interface Product {
  id: ProductId;
  category: ProductCategory;
  tier: ProductTier;
  displayName?: string;
  computeReserved: ComputeCapacity;
  capitalPerTurn: Capital;
  status: ProductStatus;
  attachedUpgradeCardIds: CardId[];
}

export type CardRarity = "common" | "uncommon" | "rare" | "legendary";

interface CardBase {
  id: CardId;
  name: string;
  rarity: CardRarity;
  capitalCost: Capital;
  rulesText: string;
  tags: string[];
  effectKey?: string;
}

export interface PersonCard extends CardBase {
  kind: "person";
  sharesCost?: SharesOwned;
}

export interface InfrastructureCard extends CardBase {
  kind: "infrastructure";
}

export interface EventCard extends CardBase {
  kind: "event";
}

export interface ProductCard extends CardBase {
  kind: "product";
  category: ProductCategory;
  tier: ProductTier;
  computeReserved: ComputeCapacity;
  capitalPerTurn: Capital;
}

export interface ProductUpgradeCard extends CardBase {
  kind: "productUpgrade";
  compatibleCategories?: ProductCategory[];
}

export type Card =
  | PersonCard
  | InfrastructureCard
  | EventCard
  | ProductCard
  | ProductUpgradeCard;
