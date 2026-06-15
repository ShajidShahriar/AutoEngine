import { NextResponse } from "next/server";
import { TestDriveService } from "@/services/test-drive.service";
import { testDriveSchema, formatZodErrors } from "@/lib/validators";
import { successResponse, errorResponse } from "@/types/api.types";
import type { TestDriveConfirmation } from "@/types/test-drive.types";

/**
 * POST /api/test-drives
 *
 * Books a test drive appointment.
 * Requires: vehicleId, date, timeSlot, location
 */
export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parseResult = testDriveSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        errorResponse("Validation failed", formatZodErrors(parseResult.error)),
        { status: 400 }
      );
    }

    const confirmation = TestDriveService.create(parseResult.data);

    return NextResponse.json(
      successResponse<TestDriveConfirmation>(confirmation),
      { status: 201 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Internal server error";

    if (message.includes("not found")) {
      return NextResponse.json(errorResponse(message), { status: 404 });
    }

    console.error("POST /api/test-drives error:", error);
    return NextResponse.json(
      errorResponse("Internal server error"),
      { status: 500 }
    );
  }
}
