import { NextResponse } from "next/server";
import { ReservationService } from "@/services/reservation.service";
import { reservationSchema, formatZodErrors } from "@/lib/validators";
import { successResponse, errorResponse } from "@/types/api.types";
import type { ReservationReceipt } from "@/types/reservation.types";

/**
 * POST /api/reservations
 
 * Creates a new vehicle reservation.
 * Requires: name, email, phone, vehicleId
 */
export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    const parseResult = reservationSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        errorResponse("Validation failed", formatZodErrors(parseResult.error)),
        { status: 400 }
      );
    }

    const receipt = ReservationService.create(parseResult.data);

    return NextResponse.json(
      successResponse<ReservationReceipt>(receipt),
      { status: 201 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Internal server error";

    if (message.includes("not found")) {
      return NextResponse.json(errorResponse(message), { status: 404 });
    }

    console.error("POST /api/reservations error:", error);
    return NextResponse.json(
      errorResponse("Internal server error"),
      { status: 500 }
    );
  }
}
