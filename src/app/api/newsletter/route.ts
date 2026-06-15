import { NextResponse } from "next/server";
import { NewsletterService } from "@/services/newsletter.service";
import { newsletterSchema, formatZodErrors } from "@/lib/validators";
import { successResponse, errorResponse } from "@/types/api.types";
import type { NewsletterSubscribeResponse } from "@/types/newsletter.types";

/**
 * POST /api/newsletter

 * Subscribes an email address to the newsletter.
 * Requires: email
 */
export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    const parseResult = newsletterSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        errorResponse("Validation failed", formatZodErrors(parseResult.error)),
        { status: 400 }
      );
    }

    const result = NewsletterService.subscribe(parseResult.data.email);

    return NextResponse.json(
      successResponse<NewsletterSubscribeResponse>(result),
      { status: result.subscribed ? 201 : 200 }
    );
  } catch (error) {
    console.error("POST /api/newsletter error:", error);
    return NextResponse.json(
      errorResponse("Internal server error"),
      { status: 500 }
    );
  }
}
