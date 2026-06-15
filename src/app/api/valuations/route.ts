import { NextResponse } from "next/server";
import { ValuationService } from "@/services/valuation.service";
import { valuationSchema, formatZodErrors } from "@/lib/validators";
import { successResponse, errorResponse } from "@/types/api.types";
import type { ValuationResult } from "@/types/valuation.types";

/**
 * POST /api/valuations
 *
 * Calculates a guaranteed buyout valuation for a vehicle.
 * Requires: make, model, year, mileage, condition
 * Optional: plate, state
 */
export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    const parseResult = valuationSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        errorResponse("Validation failed", formatZodErrors(parseResult.error)),
        { status: 400 }
      );
    }

    const result = ValuationService.calculate(parseResult.data);

    return NextResponse.json(
      successResponse<ValuationResult>(result),
      { status: 200 }
    );
  } catch (error) {
    console.error("POST /api/valuations error:", error);
    return NextResponse.json(
      errorResponse("Internal server error"),
      { status: 500 }
    );
  }
}
