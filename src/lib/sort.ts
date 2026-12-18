export type SortOption = "populares" | "nuevas" | "precio-asc" | "precio-desc";

export const sortLabels: Record<SortOption, string> = {
  populares: "Más vendidas",
  nuevas: "Novedades primero",
  "precio-asc": "Precio: de menor a mayor",
  "precio-desc": "Precio: de mayor a menor",
};

export function isSortOption(value: string | undefined): value is SortOption {
  return value !== undefined && Object.hasOwn(sortLabels, value);
}
