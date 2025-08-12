export type ProductType =
  | "affiliate"
  | "dropship"
  | "physical"
  | "consumable"
  | "service"
  | "digital"
  | "custom"
  | "multivendor";

export function normalizeProductType(input?: string): ProductType {
  const v = (input || "").toLowerCase();
  if (
    v === "affiliate" || v === "dropship" || v === "physical" || v === "consumable" ||
    v === "service" || v === "digital" || v === "custom" || v === "multivendor"
  ) return v as ProductType;
  return "dropship";
}
