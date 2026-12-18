export type CategoryId = "dashboard" | "tienda" | "landing" | "login";

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
}

export interface Template {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: CategoryId;
  price: number;
  oldPrice?: number;
  /** oklch hue (0-360) used to tint the generated preview */
  hue: number;
  pages: number;
  sizeKb: number;
  features: string[];
  tags: string[];
  salesThisWeek: number;
  isNew?: boolean;
}

export interface Bundle {
  id: string;
  name: string;
  description: string;
  category: CategoryId | "todo";
  discount: number;
}
