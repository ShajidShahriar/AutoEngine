import { NextRequest, NextResponse } from "next/server";
import { VehicleService } from "@/services/vehicle.service";
import { vehicleFilterSchema, formatZodErrors } from "@/lib/validators";
import { successResponse, errorResponse } from "@/types/api.types";
import type { Vehicle } from "@/types/vehicle.types";

/**
 * GET /api/vehicles
 *
 * Returns a filtered list of vehicles.
 * Query params: search, category, maxPrice
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    const rawFilters = {
      search: searchParams.get("search") ?? undefined,
      category: searchParams.get("category") ?? undefined,
      maxPrice: searchParams.get("maxPrice") ?? undefined,
    };

    const parseResult = vehicleFilterSchema.safeParse(rawFilters);

    if (!parseResult.success) {
      return NextResponse.json(
        errorResponse("Invalid filter parameters", formatZodErrors(parseResult.error)),
        { status: 400 }
      );
    }

    const vehicles = VehicleService.getFiltered(parseResult.data);

    return NextResponse.json(successResponse<Vehicle[]>(vehicles));
  } catch (error) {
    console.error("GET /api/vehicles error:", error);
    return NextResponse.json(
      errorResponse("Internal server error"),
      { status: 500 }
    );
  }
}
