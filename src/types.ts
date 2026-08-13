export interface ExtractedProduct {
  name: string;
  brand: string;
  model: string;
  variant: string;
  color: string;
  storage?: string;
  ram?: string;
  price: number;
  original_price?: number;
  rating: number;
  reviews: number;
  platform: string;
  url: string;
  image: string;
  is_demo: boolean;
}

export interface EvaluatedListing {
  platform: string;
  name: string;
  price: number;
  original_price: number;
  discount: number;
  rating: number;
  reviews: number;
  availability: string;
  delivery?: string;
  url: string;
  image: string;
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

export interface AIRecommendationResult {
  recommended_platform: string;
  recommendation: string;
  key_highlights: string[];
}

export interface PriceHistoryPoint {
  date_recorded: string;
  platform: string;
  price: number;
}

export interface FullComparisonResponse {
  success: boolean;
  product: ExtractedProduct;
  comparison: ComparisonSummary;
  recommendation: AIRecommendationResult;
  price_history: PriceHistoryPoint[];
  is_demo: boolean;
  error?: string;
}

export interface HistoryRecord {
  id: number;
  product_name: string;
  input_url: string;
  lowest_price: number;
  highest_price: number;
  best_platform: string;
  total_savings: number;
  ai_recommendation: string;
  is_demo_data: number;
  timestamp: string;
}

export interface SampleProduct {
  id: string;
  name: string;
  category: string;
  url: string;
  image: string;
  sample_price: number;
}
