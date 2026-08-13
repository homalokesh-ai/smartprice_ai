import { ProductListing } from './productSearch';
import { MatchResult } from './productMatcher';

export interface EvaluatedListing extends ProductListing {
  value_score: number;
  is_lowest_price: boolean;
  is_highest_rating: boolean;
  is_best_deal: boolean;
  savings_vs_max: number;
  ai_match_confidence: number;
  ai_match_reason: string;
}

export interface ComparisonSummary {
  lowest_price: number;
  highest_price: number;
  max_savings: number;
  savings_percentage: number;
  best_platform: string;
  best_deal_listing: EvaluatedListing;
  all_listings: EvaluatedListing[];
}

export function comparePricesAndValue(matches: MatchResult[]): ComparisonSummary {
  if (!matches || matches.length === 0) {
    throw new Error("No listings available for comparison.");
  }

  const listings = matches.map((m) => m.listing);

  // Extract prices, ratings, reviews
  const prices = listings.map((l) => l.price);
  const ratings = listings.map((l) => l.rating);
  const reviews = listings.map((l) => l.reviews);

  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const minRating = Math.min(...ratings);
  const maxRating = Math.max(...ratings);
  const minReviews = Math.min(...reviews);
  const maxReviews = Math.max(...reviews);

  const maxSavings = maxPrice - minPrice;
  const savingsPct = maxPrice > 0 ? Math.round((maxSavings / maxPrice) * 100) : 0;

  // Calculate Value Score for each listing using transparent scoring formula:
  // 60% price score + 25% rating score + 15% review count score
  const evaluated: EvaluatedListing[] = matches.map((match) => {
    const l = match.listing;

    // Price Score: Lower price = higher score (1.0 to 0.0)
    const priceRange = maxPrice - minPrice;
    const priceScore = priceRange > 0 ? (maxPrice - l.price) / priceRange : 1.0;

    // Rating Score: Higher rating = higher score (1.0 to 0.0)
    const ratingRange = maxRating - minRating;
    const ratingScore = ratingRange > 0 ? (l.rating - minRating) / ratingRange : 1.0;

    // Review Count Score: More reviews = higher trust (1.0 to 0.0)
    const reviewRange = maxReviews - minReviews;
    const reviewScore = reviewRange > 0 ? (l.reviews - minReviews) / reviewRange : 1.0;

    // Final weighted score out of 100
    const rawScore = 0.60 * priceScore + 0.25 * ratingScore + 0.15 * reviewScore;
    const valueScore = Math.round(rawScore * 100);

    const isLowest = l.price === minPrice;
    const isHighestRating = l.rating === maxRating;

    return {
      ...l,
      value_score: valueScore,
      is_lowest_price: isLowest,
      is_highest_rating: isHighestRating,
      is_best_deal: false, // will set below
      savings_vs_max: maxPrice - l.price,
      ai_match_confidence: match.confidence,
      ai_match_reason: match.reason
    };
  });

  // Sort by value score descending
  evaluated.sort((a, b) => b.value_score - a.value_score);

  // Mark top ranked listing as best deal
  if (evaluated.length > 0) {
    evaluated[0].is_best_deal = true;
  }

  const bestDeal = evaluated[0];

  return {
    lowest_price: minPrice,
    highest_price: maxPrice,
    max_savings: maxSavings,
    savings_percentage: savingsPct,
    best_platform: bestDeal.platform,
    best_deal_listing: bestDeal,
    all_listings: evaluated
  };
}
