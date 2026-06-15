
export type VehicleCondition = "Excellent" | "Great" | "Good" | "Fair";

export interface ValuationRequest {
  make: string;
  model: string;
  year: number;
  mileage: number;
  condition: VehicleCondition;
  plate?: string;
  state?: string;
}

export interface ValuationResult {
  offerId: string;
  make: string;
  model: string;
  year: number;
  mileage: number;
  condition: VehicleCondition;
  finalValue: number;
  validUntil: string;
}
