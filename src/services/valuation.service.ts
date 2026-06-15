import type { ValuationRequest, ValuationResult } from "@/types/valuation.types";
import { generateId, daysFromNow } from "@/lib/utils";


const valuations: Map<string, ValuationResult> = new Map();


export const ValuationService = {
  /**
   * Calculates the guaranteed buyout value for a vehicle.
   *
   * Formula factors:
   * 1. Base value determined by make/brand tier
   * 2. Age depreciation (up to 60% off based on vehicle age)
   * 3. Condition multiplier
   * 4. Mileage depreciation
   *
   * Minimum floor: $8,500
   */
  calculate(data: ValuationRequest): ValuationResult {
    // Step 1: Determine base value by make tier
    const makeLower = data.make.toLowerCase();
    let baseVal = 75000;

    if (["tesla", "audi", "porsche"].includes(makeLower)) {
      baseVal = 92000;
    } else if (["bmw", "mercedes", "mercedes-benz"].includes(makeLower)) {
      baseVal = 82000;
    } else if (["ford", "honda", "toyota", "chevrolet"].includes(makeLower)) {
      baseVal = 42000;
    }

    // Step 2: Age depreciation — 8% per year, max 60% off
    const age = new Date().getFullYear() - data.year;
    const ageDepreciation = Math.max(0.4, 1 - age * 0.08);

    // Step 3: Condition multiplier
    const conditionMultipliers: Record<string, number> = {
      Excellent: 1.05,
      Great: 0.95,
      Good: 0.85,
      Fair: 0.65,
    };
    const conditionMultiplier = conditionMultipliers[data.condition] ?? 0.85;

    // Step 4: Mileage depreciation — $0.28 per mile, capped at $25,000
    const mileageDepreciation = Math.min(25000, data.mileage * 0.28);

    // Step 5: Final calculation with floor
    const calculated = Math.round(
      baseVal * ageDepreciation * conditionMultiplier - mileageDepreciation
    );
    const finalValue = Math.max(8500, calculated);

    // Generate offer
    const offerId = generateId("AE-VO");
    const result: ValuationResult = {
      offerId,
      make: data.make,
      model: data.model,
      year: data.year,
      mileage: data.mileage,
      condition: data.condition,
      finalValue,
      validUntil: daysFromNow(7),
    };

    valuations.set(offerId, result);

    return result;
  },

  /**
   * Retrieves a stored valuation by offer ID.
   */
  getByOfferId(offerId: string): ValuationResult | undefined {
    return valuations.get(offerId);
  },
};
