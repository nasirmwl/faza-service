"use server";

import { getGooglePlace, type GooglePlace, type GoogleReview } from "@/lib/google-place";

export type { GoogleReview };

export type GoogleReviewsState =
  | { status: "idle" }
  | { status: "error" }
  | { status: "ready"; place: GooglePlace };

export async function loadGoogleReviews(
  _previous: GoogleReviewsState,
  _formData: FormData,
): Promise<GoogleReviewsState> {
  const place = await getGooglePlace();
  if (!place) return { status: "error" };
  return { status: "ready", place };
}
