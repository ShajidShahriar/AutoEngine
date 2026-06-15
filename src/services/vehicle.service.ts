import type { Vehicle, VehicleFilters } from "@/types/vehicle.types";
import { VEHICLES_DATA } from "@/data/seed";


export const VehicleService = {
  /**
   * Returns all vehicles from the in-memory store.
   */
  getAll(): Vehicle[] {
    return VEHICLES_DATA;
  },

  /**
   * Finds a single vehicle by its ID.
   * Returns undefined if not found.
   */
  getById(id: string): Vehicle | undefined {
    return VEHICLES_DATA.find((vehicle) => vehicle.id === id);
  },

  /**
   * Filters vehicles based on search text, category, and max price.
   * All filters are optional — omitting a filter means no restriction.
   */
  getFiltered(filters: VehicleFilters): Vehicle[] {
    return VEHICLES_DATA.filter((vehicle) => {
      // Search filter — matches against make, model, or trim
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const matchesSearch =
          vehicle.make.toLowerCase().includes(query) ||
          vehicle.model.toLowerCase().includes(query) ||
          vehicle.trim.toLowerCase().includes(query);

        if (!matchesSearch) return false;
      }

      // Category filter
      if (filters.category && vehicle.category !== filters.category) {
        return false;
      }

      // Max price filter
      if (filters.maxPrice !== undefined && vehicle.price > filters.maxPrice) {
        return false;
      }

      return true;
    });
  },
};
