import { NextResponse } from "next/server";
import { VehicleService } from "@/services/vehicle.service";
import { successResponse, errorResponse } from "@/types/api.types";
import type { Vehicle } from "@/types/vehicle.types";

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/vehicles/:id
 *
 * Returns a single vehicle by its ID.
 */
export async function GET(_request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;

    if (!id || id.trim().length === 0) {
      return NextResponse.json(
        errorResponse("Vehicle ID is required"),
        { status: 400 }
      );
    }

    const vehicle = VehicleService.getById(id);

    if (!vehicle) {
      return NextResponse.json(
        errorResponse(`Vehicle with ID "${id}" not found`),
        { status: 404 }
      );
    }

    return NextResponse.json(successResponse<Vehicle>(vehicle));
  } catch (error) {
    console.error("GET /api/vehicles/[id] error:", error);
    return NextResponse.json(
      errorResponse("Internal server error"),
      { status: 500 }
    );
  }
}
