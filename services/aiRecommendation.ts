import { GoogleGenAI, Type } from "@google/genai";
import { ComparisonSummary } from "./priceComparator";
import { ExtractedProduct } from "./productExtractor";

export interface AIRecommendationResult {
  recommended_platform: string;
  recommendation: string;
  key_highlights: string[];
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "mock_key_for_dev",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build'
    }
  }
});

export async function generateAIRecommendation(
  product: ExtractedProduct,
  comparison: ComparisonSummary
): Promise<AIRecommendationResult> {
  const bestListing = comparison.best_deal_listing;

  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY') {
    try {
      const summaryText = comparison.all_listings
        .map(
          (l) =>
            `- ${l.platform}: ₹${l.price.toLocaleString('en-IN')} (Original: ₹${l.original_price.toLocaleString('en-IN')}, Discount: ${l.discount}%), Rating: ${l.rating}⭐ (${l.reviews.toLocaleString()} reviews), Delivery: ${l.delivery || 'Standard'}`
        )
        .join('\n');

      const prompt = `Product: ${product.name}

Comparison Data Across E-Commerce Platforms:
${summaryText}

Calculated Best Value Option: ${bestListing.platform} at ₹${bestListing.price.toLocaleString('en-IN')} (Maximum Savings: ₹${comparison.max_savings.toLocaleString('en-IN')}).

Provide a concise, compelling shopping recommendation explaining why ${bestListing.platform} is the best overall deal for the user. Mention specific price savings, customer ratings, and delivery advantages.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are SmartPrice AI, an expert shopping deal advisor. Provide concise, objective recommendations based on real price savings and platform trust.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              recommended_platform: { type: Type.STRING },
              recommendation: { type: Type.STRING },
              key_highlights: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ['recommended_platform', 'recommendation', 'key_highlights']
          }
        }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text.trim());
        return {
          recommended_platform: parsed.recommended_platform || bestListing.platform,
          recommendation: parsed.recommendation,
          key_highlights: parsed.key_highlights || [
            `Lowest price at ₹${bestListing.price.toLocaleString('en-IN')}`,
            `Save ₹${comparison.max_savings.toLocaleString('en-IN')} compared to highest listed price`,
            `Trusted store with ${bestListing.rating}⭐ rating across ${bestListing.reviews.toLocaleString()} reviews`
          ]
        };
      }
    } catch (e) {
      console.warn("AI Recommendation fallback:", e);
    }
  }

  // Fallback natural language recommendation generated deterministically
  const savingsText = comparison.max_savings > 0 
    ? `saving you ₹${comparison.max_savings.toLocaleString('en-IN')} compared to the highest price.` 
    : `offering the most competitive pricing.`;

  return {
    recommended_platform: bestListing.platform,
    recommendation: `${bestListing.platform} provides the best overall deal for ${product.name} at ₹${bestListing.price.toLocaleString('en-IN')}, ${savingsText} It maintains a strong ${bestListing.rating}⭐ rating with over ${bestListing.reviews.toLocaleString()} verified customer reviews and ${bestListing.delivery || 'fast delivery'}.`,
    key_highlights: [
      `Lowest price found: ₹${bestListing.price.toLocaleString('en-IN')} (${bestListing.discount}% off MSRP)`,
      `Save up to ₹${comparison.max_savings.toLocaleString('en-IN')} across competing platforms`,
      `Strong seller confidence with ${bestListing.rating}⭐ rating (${bestListing.reviews.toLocaleString()} reviews)`,
      `${bestListing.delivery || 'Free delivery available'}`
    ]
  };
}
