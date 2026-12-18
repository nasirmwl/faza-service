import { site } from "@/lib/site";

export type GoogleReview = {
  name: string;
  photoUrl: string | null;
  profileUrl: string | null;
  rating: number;
  text: string;
  when: string;
  reviewUrl: string;
  flagUrl: string | null;
};

export type GooglePlace = {
  rating: number;
  reviewCount: number;
  reviews: GoogleReview[];
};

type PlaceReview = {
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  authorAttribution?: {
    displayName?: string;
    uri?: string;
    photoUri?: string;
  };
  googleMapsUri?: string;
  flagContentUri?: string;
};

type PlaceResponse = {
  rating?: number;
  userRatingCount?: number;
  reviews?: PlaceReview[];
};

const FIELD_MASK = "rating,userRatingCount,reviews";
const REQUEST_TIMEOUT_MS = 8000;

function normalizePlace(place: PlaceResponse): GooglePlace {
  const reviews = (place.reviews ?? []).flatMap((review) => {
    const name = review.authorAttribution?.displayName?.trim();
    if (!name || typeof review.rating !== "number") return [];
    return [
      {
        name,
        photoUrl: review.authorAttribution?.photoUri ?? null,
        profileUrl: review.authorAttribution?.uri ?? null,
        rating: review.rating,
        text: review.text?.text?.trim() ?? "",
        when: review.relativePublishTimeDescription ?? "",
        reviewUrl: review.googleMapsUri || site.google.profile,
        flagUrl: review.flagContentUri ?? null,
      },
    ];
  });

  return {
    rating: place.rating as number,
    reviewCount: place.userRatingCount as number,
    reviews: reviews.slice(0, 5),
  };
}

export async function getGooglePlace(): Promise<GooglePlace | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return null;

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${site.google.placeId}`,
      {
        headers: {
          "X-Goog-Api-Key": key,
          "X-Goog-FieldMask": FIELD_MASK,
        },
        cache: "no-store",
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      },
    );

    // 429 and other quota errors fall through to the Google review buttons.
    if (!response.ok) return null;

    const place = (await response.json()) as PlaceResponse;
    if (typeof place.rating !== "number" || typeof place.userRatingCount !== "number") {
      return null;
    }

    return normalizePlace(place);
  } catch {
    return null;
  }
}
