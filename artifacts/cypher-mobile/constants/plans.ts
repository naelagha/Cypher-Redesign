export type MachineId = "jl05" | "jl10";
export type PlanTier = "taster" | "discovery" | "mastery";
export type CurrentMethod = "cafe" | "capsules";

export interface Machine {
  id: MachineId;
  name: string;
  subtitle: string;
  price: number;
  monthlyPlans: Record<PlanTier, number>;
}

export interface PlanTierInfo {
  id: PlanTier;
  label: string;
  capsules: string;
  beans: string;
}

export const MACHINES: Machine[] = [
  {
    id: "jl05",
    name: "JL05",
    subtitle: "Compact · 19-bar",
    price: 2899,
    monthlyPlans: {
      taster: 506,
      discovery: 786,
      mastery: 1066,
    },
  },
  {
    id: "jl10",
    name: "JL10",
    subtitle: "Pro · 19-bar",
    price: 4999,
    monthlyPlans: {
      taster: 681,
      discovery: 961,
      mastery: 1241,
    },
  },
];

export const PLAN_TIERS: PlanTierInfo[] = [
  { id: "taster", label: "Taster", capsules: "60 caps", beans: "250g" },
  { id: "discovery", label: "Discovery", capsules: "120 caps", beans: "500g" },
  { id: "mastery", label: "Mastery", capsules: "180 caps", beans: "750g" },
];

export const CAFE_PRICE_PER_DRINK = 20;
export const CAPSULE_PRICE_PER_DRINK = 3.7;

export const SUBSCRIPTION_URL =
  "https://www.bycypher.com/collections/machines-coffee-subscription";
