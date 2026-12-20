import type { Category, SortKey, Vehicle } from "@/lib/types";

export function filterVehicles(
  list: Vehicle[],
  query: { q: string; category: Category | "All"; sort: SortKey },
) {
  const needle = query.q.trim().toLowerCase();
  const filtered = list.filter((vehicle) => {
    const categoryMatch = query.category === "All" || vehicle.category === query.category;
    const text = `${vehicle.name} ${vehicle.code} ${vehicle.tagline} ${vehicle.category} ${vehicle.summary}`.toLowerCase();
    const textMatch = needle.length === 0 || text.includes(needle);
    return categoryMatch && textMatch;
  });

  const sorted = [...filtered];
  if (query.sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
  if (query.sort === "price") sorted.sort((a, b) => a.price - b.price);
  if (query.sort === "range") sorted.sort((a, b) => parseInt(b.range, 10) - parseInt(a.range, 10));
  return sorted;
}
